# AD-09-API-08: Gán role cho người dùng

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-09-API-08 |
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
| Idempotency         | Không áp dụng                                  |
| Chống ghi đè        | `lock_version` của người dùng                  |

### 3.2 Mô tả

Thay toàn bộ role quản trị của một người. `BUYER`, `SELLER` giữ nguyên, không nằm trong danh sách này. Gửi mảng rỗng là gỡ hết quyền quản trị.

## 4. Endpoint

### 4.1 Endpoint

```http
PUT /api/v1/admin/users/{id}/roles
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

| Tên  | Kiểu    | Mô tả                |
| ---- | ------- | -------------------- |
| `id` | integer | Bản ghi cần thao tác |

### 4.4 Query parameter

Không áp dụng.

## 5. Request body

### 5.1 Ví dụ

```json
{ "role_ids": [4, 6], "lock_version": 0 }
```

### 5.2 Định nghĩa trường

| Trường         | Cột DB                  | Kiểu    | Bắt buộc | Cho null | Quy tắc                                     |
| -------------- | ----------------------- | ------- | -------- | -------- | ------------------------------------------- |
| `role_ids`     | `mst_user_role`         | array   | Có       | Không    | 0 tới 20 số, không trùng, role phải tồn tại |
| `lock_version` | `mst_user.lock_version` | integer | Có       | Không    | Đúng số đã đọc                              |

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
    "id": 12,
    "email": "nhanvien@example.com",
    "full_name": "Nhân viên mẫu",
    "status": "ACTIVE",
    "roles": [{ "id": 4, "code": "ADMIN", "name": "Quản trị viên" }],
    "must_change_password": false,
    "last_login_at": "2027-01-01T08:00:00.000Z",
    "lock_version": 1,
    "created_at": "2027-01-01T03:00:00.000Z"
  }
}
```

### 6.2 Định nghĩa trường

| Trường                                   | Cột DB                      | Kiểu     | Cho null | Mô tả                            |
| ---------------------------------------- | --------------------------- | -------- | -------- | -------------------------------- |
| `id`, `email`, `full_name`, `created_at` | Cùng tên                    | -        | Không    |                                  |
| `status`                                 | `status`                    | string   | Không    | `ACTIVE`, `LOCKED`               |
| `roles[]`                                | `mst_user_role`, `mst_role` | array    | Không    | Gồm cả `BUYER`, `SELLER`         |
| `must_change_password`                   | Cùng tên                    | boolean  | Không    | Đang dùng mật khẩu tạm           |
| `last_login_at`                          | Cùng tên                    | datetime | Có       | `null` là chưa đăng nhập lần nào |
| `lock_version`                           | Cùng tên                    | integer  | Không    | Gửi lại khi sửa, xóa             |

### 6.3 Mã lỗi

| Status | `code`                      | Khi nào                                                                 | `field` / `message_key`                       | Frontend xử lý               |
| ------ | --------------------------- | ----------------------------------------------------------------------- | --------------------------------------------- | ---------------------------- |
| 400    | `BAD_REQUEST`               | `id` không phải số nguyên từ 1 tới 2.147.483.647                        | -                                             | Thông báo lỗi chung          |
| 400    | `BAD_REQUEST`               | JSON hỏng                                                               | -                                             | Thông báo lỗi chung          |
| 403    | `FORBIDDEN`                 | Người bị thao tác có quyền mà người gọi không có, hoặc là `SUPER_ADMIN` | -                                             | Thông báo nổi                |
| 404    | `NOT_FOUND`                 | Không tồn tại, hoặc ngoài phạm vi ở mục 9                               | -                                             | Thông báo, tải lại danh sách |
| 409    | `DB_OPTIMISTIC_LOCK_FAILED` | `lock_version` đã cũ                                                    | `lock_version` / `optimistic_lock`            | Thông báo, tải lại dữ liệu   |
| 422    | `VALIDATION_FAILED`         | Sai quy tắc 5.2 hoặc có trường lạ                                       | Tên trường / `validation.*`                   | Lỗi dưới ô                   |
| 422    | `BUSINESS_RULE_CONFLICT`    | Thao tác trên chính mình                                                | `id` / `business.cannot_change_self`          | Thông báo nổi                |
| 422    | `BUSINESS_RULE_CONFLICT`    | Đây là `SUPER_ADMIN` cuối cùng đang hoạt động                           | `id` / `business.last_super_admin`            | Thông báo nổi                |
| 422    | `BUSINESS_RULE_CONFLICT`    | Một role không tồn tại hoặc đã xóa                                      | `role_ids` / `business.role_not_found`        | Lỗi dưới ô role              |
| 422    | `BUSINESS_RULE_CONFLICT`    | Role có quyền mà người gọi không có                                     | `role_ids` / `business.permission_escalation` | Lỗi dưới ô role              |
| 422    | `BUSINESS_RULE_CONFLICT`    | Có `BUYER` hoặc `SELLER` trong danh sách                                | `role_ids` / `business.role_not_assignable`   | Lỗi dưới ô role              |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                                                                                       | Áp dụng thế nào ở API này                                                           |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| [USER-04](../../business-rules/02-identity.md), [USER-05](../../business-rules/02-identity.md), [USER-07 → USER-09](../../business-rules/02-identity.md) | Áp dụng đầy đủ                                                                      |
| [ROLE-05](../../business-rules/02-identity.md)                                                                                                           | Kiểm tra cả role **được thêm** lẫn role **bị gỡ**: không gỡ được quyền cao hơn mình |
| [ROLE-06](../../business-rules/02-identity.md)                                                                                                           | Có hiệu lực ngay, không cần đăng nhập lại                                           |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                               | Phạm vi dữ liệu |
| ------------------------------------- | --------------- |
| Nhân viên có quyền `user.assign_role` | Toàn sàn        |

## 10. Xử lý

### 10.1 Các bước

Trước khi khóa, xóa hoặc gỡ role của một `SUPER_ADMIN`: khóa dòng role `SUPER_ADMIN` bằng `FOR UPDATE`, rồi mới đếm số người còn lại. Không khóa thì hai người cùng lúc khóa lẫn nhau, và hệ thống không còn ai quản trị.

Khóa các role được chọn bằng `FOR SHARE`, để không ai xóa role đó đúng lúc đang gán.

### 10.2 Transaction và khóa

Một transaction: so danh sách cũ và mới, chỉ thêm và xóa phần khác nhau, tăng `lock_version`.

### 10.3 Bảng đọc và ghi

| Bảng            | Thao tác                  | Điều kiện                        |
| --------------- | ------------------------- | -------------------------------- |
| `mst_role`      | SELECT … FOR SHARE        | `id IN (…)`                      |
| `mst_user_role` | INSERT, DELETE            | `user_id`, trừ `BUYER`, `SELLER` |
| `mst_user`      | UPDATE `lock_version + 1` | `id`, `lock_version`             |
| `t_audit_log`   | INSERT                    | `user.roles_changed`             |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Ghi `t_audit_log` trong cùng transaction: ai làm, với ai, giá trị trước và sau. Không ghi mật khẩu.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-USER-004 → TC-USER-006. Có feature test trong `staff.spec.ts` của `shoplite-api`.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
