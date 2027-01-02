# AUTH-API-06: Đổi mật khẩu

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung    |
| ---------- | ----------- |
| API ID     | AUTH-API-06 |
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

| Hạng mục            | Nội dung                                          |
| ------------------- | ------------------------------------------------- |
| Màn hình dùng       | [AD-03](../../screen/admin/AD-03-login.md), BU-16 |
| Module / bảng chính | `identity` / `mst_user`                           |
| Loại                | Ghi                                               |
| Idempotency         | Không áp dụng                                     |
| Chống ghi đè        | Không áp dụng                                     |

### 3.2 Mô tả

Người đang đăng nhập đổi mật khẩu của mình. Bắt buộc với nhân viên dùng mật khẩu tạm.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/auth/password/change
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
{ "current_password": "mat-khau-cu", "new_password": "mat-khau-moi-dai" }
```

### 5.2 Định nghĩa trường

| Trường             | Cột DB          | Kiểu   | Bắt buộc | Cho null | Quy tắc                                |
| ------------------ | --------------- | ------ | -------- | -------- | -------------------------------------- |
| `current_password` | `password_hash` | string | Có       | Không    | Không rỗng                             |
| `new_password`     | `password_hash` | string | Có       | Không    | 8 tới 72 ký tự, khác mật khẩu hiện tại |

### 5.3 Enum

Không áp dụng.

### 5.4 Upload file

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`. Trả access token mới và cookie mới như [AUTH-API-02](AUTH-API-02-login.md), để phiên hiện tại dùng tiếp được.

### 6.2 Định nghĩa trường

Như [AUTH-API-02](AUTH-API-02-login.md).

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                              | `field` / `message_key`                          | Frontend xử lý      |
| ------ | ------------------- | ------------------------------------ | ------------------------------------------------ | ------------------- |
| 400    | `BAD_REQUEST`       | JSON hỏng                            | -                                                | Thông báo lỗi chung |
| 422    | `VALIDATION_FAILED` | Mật khẩu hiện tại sai                | `current_password` / `validation.password_wrong` | Lỗi dưới ô          |
| 422    | `VALIDATION_FAILED` | Mật khẩu mới sai quy tắc             | `new_password` / `validation.*`                  | Lỗi dưới ô          |
| 422    | `VALIDATION_FAILED` | Mật khẩu mới trùng mật khẩu hiện tại | `new_password` / `validation.password_same`      | Lỗi dưới ô          |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

| Mã                                             | Áp dụng thế nào ở API này                      |
| ---------------------------------------------- | ---------------------------------------------- |
| [AUTH-03](../../business-rules/02-identity.md) | Áp dụng đầy đủ                                 |
| [USER-02](../../business-rules/02-identity.md) | Đổi xong thì `must_change_password` về `false` |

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

Một transaction: đổi mật khẩu, thu hồi **mọi** phiên, mở phiên mới cho thiết bị này.

### 10.3 Bảng đọc và ghi

| Bảng                | Thao tác                        | Điều kiện        |
| ------------------- | ------------------------------- | ---------------- |
| `mst_user`          | UPDATE                          | `id` trong token |
| `tmp_refresh_token` | UPDATE `revoked_at`, rồi INSERT | `user_id`        |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Log `auth.password_changed` với `user_id`.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-USER-002. Có feature test trong `auth.spec.ts` của `shoplite-api`.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
