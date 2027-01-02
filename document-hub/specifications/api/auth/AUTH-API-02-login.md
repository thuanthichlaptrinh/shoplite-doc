# AUTH-API-02: Đăng nhập

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung    |
| ---------- | ----------- |
| API ID     | AUTH-API-02 |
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

| Hạng mục            | Nội dung                                                                                                                            |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Màn hình dùng       | [AD-03](../../screen/admin/AD-03-login.md), [SE-01](../../screen/seller/SE-01-login.md), [BU-03](../../screen/buyer/BU-03-login.md) |
| Module / bảng chính | `identity` / `mst_user`                                                                                                             |
| Loại                | Ghi                                                                                                                                 |
| Idempotency         | Không áp dụng                                                                                                                       |
| Chống ghi đè        | Không áp dụng                                                                                                                       |

### 3.2 Mô tả

Kiểm tra email và mật khẩu, mở một phiên mới. Cả ba app dùng chung API này; app nào cần vai trò gì thì tự kiểm tra `roles`.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/auth/login
```

### 4.2 Header

`X-App`: app đang gọi, `admin`, `seller` hoặc `buyer`. Quyết định tên cookie. Không gửi hoặc giá trị lạ thì dùng cookie `refresh_token`.

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

Không áp dụng.

## 5. Request body

### 5.1 Ví dụ

```json
{ "email": "ten@example.com", "password": "mat-khau-dai" }
```

### 5.2 Định nghĩa trường

| Trường     | Cột DB          | Kiểu   | Bắt buộc | Cho null | Quy tắc                                    |
| ---------- | --------------- | ------ | -------- | -------- | ------------------------------------------ |
| `email`    | `email`         | string | Có       | Không    | Đổi về chữ thường                          |
| `password` | `password_hash` | string | Có       | Không    | Không rỗng. Không báo quy tắc độ dài ở đây |

### 5.3 Enum

Không áp dụng.

### 5.4 Upload file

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
      "roles": ["BUYER"],
      "must_change_password": false
    }
  }
}
```

### 6.2 Định nghĩa trường

| Trường                       | Cột DB       | Kiểu    | Cho null | Mô tả                                                                                             |
| ---------------------------- | ------------ | ------- | -------- | ------------------------------------------------------------------------------------------------- |
| `data.access_token`          | -            | string  | Không    | JWT sống 15 phút, chứa `sub`, `roles`, `sid` (mã phiên). Frontend chỉ giữ trong bộ nhớ            |
| `data.expires_in`            | -            | integer | Không    | Số giây còn lại                                                                                   |
| `data.user`                  | `mst_user`   | object  | Không    | `id`, `email`, `full_name`, `roles`, `must_change_password`                                       |
| Cookie `refresh_token_<app>` | `token_hash` | -       | Không    | `HttpOnly; Secure; SameSite=Lax; Path=/api/v1/auth; Max-Age=604800`. Không bao giờ nằm trong body |

### 6.3 Mã lỗi

| Status | `code`                | Khi nào                                                                                         | `field` / `message_key`     | Frontend xử lý                               |
| ------ | --------------------- | ----------------------------------------------------------------------------------------------- | --------------------------- | -------------------------------------------- |
| 400    | `BAD_REQUEST`         | JSON hỏng                                                                                       | -                           | Thông báo lỗi chung                          |
| 422    | `VALIDATION_FAILED`   | Sai quy tắc 5.2 hoặc có trường lạ                                                               | Tên trường / `validation.*` | Lỗi dưới ô                                   |
| 401    | `INVALID_CREDENTIALS` | Email không tồn tại hoặc sai mật khẩu, **cùng một phản hồi**                                    | -                           | Thông báo trên form, giữ email, xóa mật khẩu |
| 403    | `ACCOUNT_LOCKED`      | **Mật khẩu đúng** nhưng tài khoản bị khóa. Sai mật khẩu thì vẫn trả 401, để không lộ trạng thái | -                           | Báo tài khoản bị khóa                        |
| 429    | `TOO_MANY_REQUESTS`   | **Từ M7.** Thử quá nhiều lần                                                                    | -                           | Báo chờ theo `Retry-After`                   |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

| Mã                                                       | Áp dụng thế nào ở API này |
| -------------------------------------------------------- | ------------------------- |
| [AUTH-04 → AUTH-06](../../business-rules/02-identity.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò | Phạm vi dữ liệu |
| ------- | --------------- |
| Khách   | -               |

## 10. Xử lý

### 10.1 Các bước

1. Tìm người dùng theo email.
2. Không thấy thì **vẫn so mật khẩu với một bản băm giả**. Bỏ bước này, phản hồi cho email không tồn tại nhanh hơn hẳn và để lộ email nào có thật.
3. Đúng thì tạo refresh token ngẫu nhiên 256 bit, chỉ lưu SHA-256 của nó, với `family_id` mới.

### 10.2 Transaction và khóa

Một transaction sau khi mật khẩu đã đúng: khóa dòng người dùng, **đọc lại** mật khẩu và trạng thái, ghi lần đăng nhập gần nhất, mở phiên. Nếu không đọc lại, người vừa bị khóa trong lúc đang so mật khẩu vẫn vào được.

### 10.3 Bảng đọc và ghi

| Bảng                | Thao tác                                    | Điều kiện                            |
| ------------------- | ------------------------------------------- | ------------------------------------ |
| `mst_user`          | SELECT                                      | `lower(email)`, `deleted_at IS NULL` |
| `mst_user`          | SELECT … FOR UPDATE, UPDATE `last_login_at` | `id`                                 |
| `tmp_refresh_token` | INSERT                                      | `expires_at` sau 7 ngày              |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Log `auth.login_failed` với `user_id`, hoặc `unknown` khi email không tồn tại. Không log email, mật khẩu.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-AUTH-002, TC-AUTH-005. Có feature test trong `auth.spec.ts` của `shoplite-api`.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                           | Giả định đang dùng                                                                                 |
| --- | --------------------------------- | -------------------------------------------------------------------------------------------------- |
| 1   | Ba app có dùng chung phiên không? | **Đã chốt 2027-01-02:** không. Mỗi app một cookie, nên một người mở được hai app với hai tài khoản |
