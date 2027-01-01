# AD-09-API-03: Tạo nhân viên

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-09-API-03 |
| Khu vực    | admin        |
| Trạng thái | Đã làm       |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung             |
| ------- | ---------- | -------------------- |
| v0.1    | 2027-01-01 | Bản đầu tiên         |
| v1.0    | 2027-01-01 | Sửa theo code đã làm |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                       |
| ------------------- | ---------------------------------------------- |
| Màn hình dùng       | [AD-09](../../screen/admin/AD-09-user-list.md) |
| Module / bảng chính | `identity` / `mst_user`, `mst_user_role`       |
| Loại                | Ghi                                            |
| Idempotency         | Không cần key. Gửi lại bị trùng email chặn     |
| Chống ghi đè        | Không áp dụng                                  |

### 3.2 Mô tả

Tạo tài khoản nhân viên kèm role. Hệ thống sinh mật khẩu tạm và trả về **đúng một lần** để admin đưa cho nhân viên.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/admin/users
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

Không áp dụng.

## 5. Request body

### 5.1 Ví dụ

```json
{ "email": "nhanvien@example.com", "full_name": "Nhân viên mẫu", "role_ids": [4] }
```

### 5.2 Định nghĩa trường

| Trường      | Cột DB          | Kiểu   | Bắt buộc | Cho null | Quy tắc                                                                        |
| ----------- | --------------- | ------ | -------- | -------- | ------------------------------------------------------------------------------ |
| `email`     | `email`         | string | Có       | Không    | Đúng dạng email, tối đa 254; đổi về chữ thường                                 |
| `full_name` | `full_name`     | string | Có       | Không    | Tối đa 100, không rỗng                                                         |
| `role_ids`  | `mst_user_role` | array  | Có       | Không    | 1 tới 20 số, không trùng, role phải tồn tại. Cần thêm quyền `user.assign_role` |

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
    "id": 12,
    "email": "nhanvien@example.com",
    "full_name": "Nhân viên mẫu",
    "status": "ACTIVE",
    "roles": [{ "id": 4, "code": "ADMIN", "name": "Quản trị viên" }],
    "must_change_password": true,
    "last_login_at": null,
    "lock_version": 0,
    "created_at": "2027-01-01T03:00:00.000Z",
    "temporary_password": "<16 ký tự ngẫu nhiên>"
  }
}
```

### 6.2 Định nghĩa trường

| Trường                                   | Cột DB                      | Kiểu     | Cho null | Mô tả                                               |
| ---------------------------------------- | --------------------------- | -------- | -------- | --------------------------------------------------- |
| `id`, `email`, `full_name`, `created_at` | Cùng tên                    | -        | Không    |                                                     |
| `status`                                 | `status`                    | string   | Không    | `ACTIVE`, `LOCKED`                                  |
| `roles[]`                                | `mst_user_role`, `mst_role` | array    | Không    | Gồm cả `BUYER`, `SELLER`                            |
| `must_change_password`                   | Cùng tên                    | boolean  | Không    | Đang dùng mật khẩu tạm                              |
| `last_login_at`                          | Cùng tên                    | datetime | Có       | `null` là chưa đăng nhập lần nào                    |
| `lock_version`                           | Cùng tên                    | integer  | Không    | Gửi lại khi sửa, xóa                                |
| `temporary_password`                     | `password_hash`             | string   | Không    | Chỉ có trong phản hồi này. Database chỉ giữ bản băm |

### 6.3 Mã lỗi

| Status | `code`                   | Khi nào                                  | `field` / `message_key`                       | Frontend xử lý      |
| ------ | ------------------------ | ---------------------------------------- | --------------------------------------------- | ------------------- |
| 400    | `BAD_REQUEST`            | JSON hỏng                                | -                                             | Thông báo lỗi chung |
| 422    | `VALIDATION_FAILED`      | Sai quy tắc 5.2 hoặc có trường lạ        | Tên trường / `validation.*`                   | Lỗi dưới ô          |
| 422    | `VALIDATION_FAILED`      | Email đã có                              | `email` / `validation.unique`                 | Lỗi dưới ô          |
| 422    | `BUSINESS_RULE_CONFLICT` | Một role không tồn tại hoặc đã xóa       | `role_ids` / `business.role_not_found`        | Lỗi dưới ô role     |
| 422    | `BUSINESS_RULE_CONFLICT` | Role có quyền mà người gọi không có      | `role_ids` / `business.permission_escalation` | Lỗi dưới ô role     |
| 422    | `BUSINESS_RULE_CONFLICT` | Có `BUYER` hoặc `SELLER` trong danh sách | `role_ids` / `business.role_not_assignable`   | Lỗi dưới ô role     |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                                                                             | Áp dụng thế nào ở API này             |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| [USER-01](../../business-rules/02-identity.md), [USER-02](../../business-rules/02-identity.md), [USER-07](../../business-rules/02-identity.md) | Người mới luôn có thêm `BUYER`        |
| [ROLE-05](../../business-rules/02-identity.md)                                                                                                 | Chống tự nâng quyền qua tài khoản phụ |
| [AUTH-02](../../business-rules/02-identity.md), [AUTH-03](../../business-rules/02-identity.md)                                                 | Áp dụng đầy đủ                        |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                                                           | Phạm vi dữ liệu |
| ----------------------------------------------------------------- | --------------- |
| Nhân viên có **cả hai** quyền `user.manage` và `user.assign_role` | Toàn sàn        |

## 10. Xử lý

### 10.1 Các bước

Phản hồi có `Cache-Control: no-store`. Bộ ghi log phải che trường `temporary_password`.

### 10.2 Transaction và khóa

Một transaction: người dùng, role, nhật ký. Băm mật khẩu trước khi mở transaction.

### 10.3 Bảng đọc và ghi

| Bảng            | Thao tác | Điều kiện                     |
| --------------- | -------- | ----------------------------- |
| `mst_user`      | INSERT   | `must_change_password = true` |
| `mst_user_role` | INSERT   | `BUYER` và các role đã chọn   |
| `t_audit_log`   | INSERT   | `user.created`                |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Ghi `t_audit_log` trong cùng transaction: ai làm, với ai, giá trị trước và sau. Không ghi mật khẩu.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-USER-001, TC-USER-002. Có feature test trong `staff.spec.ts` của `shoplite-api`.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                            | Giả định đang dùng                                     |
| --- | -------------------------------------------------- | ------------------------------------------------------ |
| 1   | Gửi mật khẩu tạm qua email thay vì hiện cho admin? | M2 chưa có email. Từ M5 đổi sang gửi link đặt mật khẩu |
