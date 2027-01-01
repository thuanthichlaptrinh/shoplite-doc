# AUTH-API-05: Thông tin của tôi

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung    |
| ---------- | ----------- |
| API ID     | AUTH-API-05 |
| Khu vực    | auth        |
| Trạng thái | Đã làm      |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung             |
| ------- | ---------- | -------------------- |
| v0.1    | 2027-01-01 | Bản đầu tiên         |
| v1.0    | 2027-01-01 | Sửa theo code đã làm |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                |
| ------------------- | ----------------------- |
| Màn hình dùng       | Mọi app                 |
| Module / bảng chính | `identity` / `mst_user` |
| Loại                | Đọc                     |
| Idempotency         | Không áp dụng           |
| Chống ghi đè        | Không áp dụng           |

### 3.2 Mô tả

Trả người dùng hiện tại, đọc từ database chứ không lấy từ token.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/auth/me
```

### 4.2 Header

Theo quy ước chung.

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
    "id": 7,
    "email": "ten@example.com",
    "full_name": "Nguyễn Văn Mẫu",
    "roles": ["BUYER", "ADMIN"],
    "permissions": ["category.view", "category.manage"],
    "must_change_password": false
  }
}
```

### 6.2 Định nghĩa trường

| Trường                                    | Cột DB                 | Kiểu                    | Cho null | Mô tả                                                                                                  |
| ----------------------------------------- | ---------------------- | ----------------------- | -------- | ------------------------------------------------------------------------------------------------------ |
| `data.id`, `data.email`, `data.full_name` | Cùng tên               | integer, string, string | Không    |                                                                                                        |
| `data.roles`                              | `mst_user_role`        | array                   | Không    | Mã các role                                                                                            |
| `data.permissions`                        | `mst_role_permission`  | array                   | Không    | Hợp quyền của mọi role. Rỗng với người mua, người bán. Chỉ để ẩn menu và nút; server luôn kiểm tra lại |
| `data.must_change_password`               | `must_change_password` | boolean                 | Không    | `true` thì mọi API khác trả 403 `PASSWORD_CHANGE_REQUIRED`, trừ đổi mật khẩu và đăng xuất              |

### 6.3 Mã lỗi

| Status | `code`            | Khi nào                             | `field` / `message_key` | Frontend xử lý                                                |
| ------ | ----------------- | ----------------------------------- | ----------------------- | ------------------------------------------------------------- |
| 401    | `UNAUTHENTICATED` | Thiếu token, token sai hoặc hết hạn | -                       | Gọi [AUTH-API-03](AUTH-API-03-refresh.md) một lần rồi thử lại |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                             | Áp dụng thế nào ở API này                   |
| ---------------------------------------------- | ------------------------------------------- |
| [AUTH-09](../../business-rules/02-identity.md) | 401 khi chưa đăng nhập, 403 khi sai vai trò |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò            | Phạm vi dữ liệu        |
| ------------------ | ---------------------- |
| Người đã đăng nhập | Chỉ tài khoản của mình |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng       | Thao tác | Điều kiện                              |
| ---------- | -------- | -------------------------------------- |
| `mst_user` | SELECT   | `id` trong token, `deleted_at IS NULL` |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-AUTH-004. Có feature test trong `auth.spec.ts` của `shoplite-api`.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
