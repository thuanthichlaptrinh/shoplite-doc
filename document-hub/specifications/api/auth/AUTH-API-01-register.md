# AUTH-API-01: Đăng ký

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung    |
| ---------- | ----------- |
| API ID     | AUTH-API-01 |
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

| Hạng mục            | Nội dung                                      |
| ------------------- | --------------------------------------------- |
| Màn hình dùng       | [BU-02](../../screen/buyer/BU-02-register.md) |
| Module / bảng chính | `identity` / `mst_user`                       |
| Loại                | Ghi                                           |
| Idempotency         | Không áp dụng                                 |
| Chống ghi đè        | Không áp dụng                                 |

### 3.2 Mô tả

Tạo tài khoản người mua và đăng nhập luôn, để người dùng không phải nhập lại.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/auth/register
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
{ "email": "ten@example.com", "password": "mat-khau-dai", "full_name": "Nguyễn Văn Mẫu" }
```

### 5.2 Định nghĩa trường

| Trường      | Cột DB          | Kiểu   | Bắt buộc | Cho null | Quy tắc                                                                                   |
| ----------- | --------------- | ------ | -------- | -------- | ----------------------------------------------------------------------------------------- |
| `email`     | `email`         | string | Có       | Không    | Đúng dạng email, tối đa 254; bỏ khoảng trắng, đổi về chữ thường trước khi kiểm tra và lưu |
| `password`  | `password_hash` | string | Có       | Không    | 8 tới 72 ký tự. Không cắt khoảng trắng                                                    |
| `full_name` | `full_name`     | string | Có       | Không    | Tối đa 100, không rỗng                                                                    |

### 5.3 Enum

Không áp dụng.

### 5.4 Upload file

Không áp dụng.

## 6. Response

### 6.1 Thành công

`201`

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

| Status | `code`              | Khi nào                           | `field` / `message_key`       | Frontend xử lý                     |
| ------ | ------------------- | --------------------------------- | ----------------------------- | ---------------------------------- |
| 400    | `BAD_REQUEST`       | JSON hỏng                         | -                             | Thông báo lỗi chung                |
| 422    | `VALIDATION_FAILED` | Sai quy tắc 5.2 hoặc có trường lạ | Tên trường / `validation.*`   | Lỗi dưới ô                         |
| 422    | `VALIDATION_FAILED` | Email đã có                       | `email` / `validation.unique` | Lỗi dưới ô, kèm liên kết Đăng nhập |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

| Mã                                                       | Áp dụng thế nào ở API này                                      |
| -------------------------------------------------------- | -------------------------------------------------------------- |
| [AUTH-01 → AUTH-03](../../business-rules/02-identity.md) | Áp dụng đầy đủ. Gửi kèm `roles` thì bị từ chối vì là trường lạ |
| [AUTH-11](../../business-rules/02-identity.md)           | Không có cách nào tạo admin ở đây                              |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò | Phạm vi dữ liệu |
| ------- | --------------- |
| Khách   | -               |

## 10. Xử lý

### 10.1 Các bước

Băm mật khẩu **trước** khi mở transaction. Băm tốn khoảng 100 ms, làm bên trong sẽ giữ kết nối database vô ích.

### 10.2 Transaction và khóa

Một transaction: thêm người dùng, thêm phiên. Email trùng do unique index trên `lower(email)` chặn, không dựa vào câu SELECT trước đó.

### 10.3 Bảng đọc và ghi

| Bảng                | Thao tác | Điều kiện                                     |
| ------------------- | -------- | --------------------------------------------- |
| `mst_user`          | INSERT   | Kèm một dòng `mst_user_role` với role `BUYER` |
| `tmp_refresh_token` | INSERT   | `family_id` mới                               |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Log `user.registered` với `user_id`. **Không log email, mật khẩu, token.**

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-AUTH-001, TC-AUTH-005. Có feature test trong `auth.spec.ts` của `shoplite-api`.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                 | Giả định đang dùng                                                                        |
| --- | --------------------------------------- | ----------------------------------------------------------------------------------------- |
| 1   | Đăng ký xong có tự đăng nhập không?     | Có                                                                                        |
| 2   | 422 email trùng làm lộ email đã đăng ký | Chấp nhận, vì người dùng cần biết; AUTH-04 chỉ nói về đăng nhập. Giới hạn số lần gọi ở M7 |
