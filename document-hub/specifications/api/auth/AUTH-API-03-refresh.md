# AUTH-API-03: Đổi token mới

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung    |
| ---------- | ----------- |
| API ID     | AUTH-API-03 |
| Khu vực    | auth        |
| Trạng thái | Đã làm      |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung                                |
| ------- | ---------- | --------------------------------------- |
| v0.1    | 2027-01-01 | Bản đầu tiên                            |
| v1.0    | 2027-01-01 | Sửa theo code đã làm                    |
| v1.1    | 2027-01-02 | Mỗi app một cookie, theo header `X-App` |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                         |
| ------------------- | -------------------------------- |
| Màn hình dùng       | Mọi app                          |
| Module / bảng chính | `identity` / `tmp_refresh_token` |
| Loại                | Ghi                              |
| Idempotency         | Không áp dụng                    |
| Chống ghi đè        | Không áp dụng                    |

### 3.2 Mô tả

Đổi refresh token trong cookie lấy access token mới và refresh token mới. Gọi khi mở app và khi gặp 401.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/auth/refresh
```

### 4.2 Header

`X-App`: app đang gọi, `admin`, `seller` hoặc `buyer`. Quyết định tên cookie. Không gửi hoặc giá trị lạ thì dùng cookie `refresh_token`.

Mọi API dùng cookie refresh kiểm tra thêm header `Origin`: có gửi thì phải nằm trong `CORS_ORIGINS`, để trang khác không gửi hộ được. Trình duyệt luôn gửi header này với `POST`; công cụ dòng lệnh không gửi thì bỏ qua.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

Không áp dụng.

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{
  "data": {
    "access_token": "eyJhbGciOi…",
    "expires_in": 900,
    "user": {
      "id": 7,
      "email": "ten@example.com",
      "full_name": "Nguyễn Văn Mẫu",
      "roles": ["BUYER"]
    }
  }
}
```

### 6.2 Định nghĩa trường

Như [AUTH-API-02](AUTH-API-02-login.md). `roles` đọc lại từ database, nên vừa mở shop xong gọi API này là có `SELLER`.

### 6.3 Mã lỗi

| Status | `code`                  | Khi nào                                             | `field` / `message_key` | Frontend xử lý                                                                    |
| ------ | ----------------------- | --------------------------------------------------- | ----------------------- | --------------------------------------------------------------------------------- |
| 401    | `REFRESH_TOKEN_INVALID` | Thiếu cookie, hết hạn, đã thu hồi, hoặc đã dùng rồi | -                       | Xóa phiên trong bộ nhớ, coi như khách; trang cần đăng nhập thì sang màn đăng nhập |
| 403    | `FORBIDDEN`             | `Origin` lạ                                         | -                       | -                                                                                 |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                             | Áp dụng thế nào ở API này                |
| ---------------------------------------------- | ---------------------------------------- |
| [AUTH-07](../../business-rules/02-identity.md) | Xem 10.1                                 |
| [AUTH-10](../../business-rules/02-identity.md) | Đây là cách duy nhất để nhận vai trò mới |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                     | Phạm vi dữ liệu     |
| --------------------------- | ------------------- |
| Ai có cookie refresh hợp lệ | Phiên của cookie đó |

## 10. Xử lý

### 10.1 Các bước

1. Băm token trong cookie, tìm phiên. Không có thì trả 401.
2. **Khóa dòng người dùng** bằng `FOR UPDATE`, rồi đọc lại phiên. Nhờ vậy mỗi lúc chỉ một request của một người được đổi token: không token nào đổi được hai lần, và người đang bị khóa không kịp lấy token mới.
3. Đã thu hồi, hết hạn, hoặc tài khoản không còn hoạt động: trả 401.
4. Đã dùng rồi (`used_at` có giá trị): **token đã bị lộ hoặc gửi lại**. Thu hồi mọi token cùng `family_id`, rồi trả 401.
5. Còn dùng được: ghi `used_at`, thêm token mới cùng `family_id`.

### 10.2 Transaction và khóa

Một transaction cho bước 2 tới 5. Lỗi 401 được ném **sau khi** transaction đã commit; ném bên trong thì việc thu hồi ở bước 4 bị rollback.

### 10.3 Bảng đọc và ghi

| Bảng                | Thao tác                     | Điều kiện                                           |
| ------------------- | ---------------------------- | --------------------------------------------------- |
| `tmp_refresh_token` | SELECT, UPDATE               | `token_hash`                                        |
| `tmp_refresh_token` | UPDATE `revoked_at` cả nhánh | Khi phát hiện dùng lại                              |
| `tmp_refresh_token` | INSERT                       | Giữ nguyên `family_id`                              |
| `mst_user`          | SELECT                       | Lấy `roles` mới nhất; tài khoản bị khóa thì trả 401 |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Log mức cảnh báo `auth.refresh_reused` với `user_id`, `family_id`.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Tác vụ hằng ngày xóa token hết hạn quá 30 ngày.

## 13. Ghi chú test

TC-AUTH-003, TC-AUTH-006. Có feature test trong `auth.spec.ts` của `shoplite-api`.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                                                               | Giả định đang dùng                                                                                           |
| --- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 1   | Hai tab cùng làm mới một lúc sẽ bị nhầm là dùng lại token, và người dùng bị đăng xuất | Frontend dùng Web Locks để mỗi lúc chỉ một tab gọi; trong một tab, các request 401 chờ chung một lần làm mới |
