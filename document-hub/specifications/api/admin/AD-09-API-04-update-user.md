# AD-09-API-04: Sửa người dùng

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-09-API-04 |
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
| Chống ghi đè        | `lock_version`                                 |

### 3.2 Mô tả

Sửa họ tên và email. Đổi email thì thu hồi mọi phiên của người đó. Role và trạng thái có API riêng.

## 4. Endpoint

### 4.1 Endpoint

```http
PUT /api/v1/admin/users/{id}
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
{ "email": "nhanvien@example.com", "full_name": "Nhân viên mẫu", "lock_version": 0 }
```

### 5.2 Định nghĩa trường

| Trường         | Cột DB         | Kiểu    | Bắt buộc | Cho null | Quy tắc                                        |
| -------------- | -------------- | ------- | -------- | -------- | ---------------------------------------------- |
| `email`        | `email`        | string  | Có       | Không    | Đúng dạng email, tối đa 254; đổi về chữ thường |
| `full_name`    | `full_name`    | string  | Có       | Không    | Tối đa 100, không rỗng                         |
| `lock_version` | `lock_version` | integer | Có       | Không    | Đúng số đã đọc                                 |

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

| Status | `code`                      | Khi nào                                                                 | `field` / `message_key`            | Frontend xử lý               |
| ------ | --------------------------- | ----------------------------------------------------------------------- | ---------------------------------- | ---------------------------- |
| 400    | `BAD_REQUEST`               | `id` không phải số nguyên từ 1 tới 2.147.483.647                        | -                                  | Thông báo lỗi chung          |
| 400    | `BAD_REQUEST`               | JSON hỏng                                                               | -                                  | Thông báo lỗi chung          |
| 403    | `FORBIDDEN`                 | Người bị thao tác có quyền mà người gọi không có, hoặc là `SUPER_ADMIN` | -                                  | Thông báo nổi                |
| 404    | `NOT_FOUND`                 | Không tồn tại, hoặc ngoài phạm vi ở mục 9                               | -                                  | Thông báo, tải lại danh sách |
| 409    | `DB_OPTIMISTIC_LOCK_FAILED` | `lock_version` đã cũ                                                    | `lock_version` / `optimistic_lock` | Thông báo, tải lại dữ liệu   |
| 422    | `VALIDATION_FAILED`         | Sai quy tắc 5.2 hoặc có trường lạ                                       | Tên trường / `validation.*`        | Lỗi dưới ô                   |
| 422    | `VALIDATION_FAILED`         | Email đã có                                                             | `email` / `validation.unique`      | Lỗi dưới ô                   |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                             | Áp dụng thế nào ở API này |
| ---------------------------------------------------------------------------------------------- | ------------------------- |
| [USER-08](../../business-rules/02-identity.md), [USER-09](../../business-rules/02-identity.md) | Áp dụng đầy đủ            |
| [AUTH-02](../../business-rules/02-identity.md)                                                 | Email duy nhất            |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                          | Phạm vi dữ liệu |
| -------------------------------- | --------------- |
| Nhân viên có quyền `user.manage` | Toàn sàn        |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Một transaction: sửa, thu hồi phiên nếu đổi email, ghi nhật ký.

### 10.3 Bảng đọc và ghi

| Bảng                | Thao tác            | Điều kiện                                  |
| ------------------- | ------------------- | ------------------------------------------ |
| `mst_user`          | UPDATE              | `id`, `lock_version`, `deleted_at IS NULL` |
| `tmp_refresh_token` | UPDATE `revoked_at` | Khi đổi email                              |
| `t_audit_log`       | INSERT              | `user.updated`                             |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Ghi `t_audit_log` trong cùng transaction: ai làm, với ai, giá trị trước và sau. Không ghi mật khẩu.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Có feature test trong `staff.spec.ts` của `shoplite-api`.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
