# AD-09-API-05: Xóa người dùng

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-09-API-05 |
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
| Loại                | Ghi, xóa mềm                                   |
| Idempotency         | Gửi lại nhận 404                               |
| Chống ghi đè        | `lock_version` trên query                      |

### 3.2 Mô tả

Xóa mềm một tài khoản tạo nhầm hoặc nhân viên đã nghỉ. Người đã có shop hoặc đơn hàng thì chỉ khóa được.

## 4. Endpoint

### 4.1 Endpoint

```http
DELETE /api/v1/admin/users/{id}?lock_version={n}
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

| Tên  | Kiểu    | Mô tả                |
| ---- | ------- | -------------------- |
| `id` | integer | Bản ghi cần thao tác |

### 4.4 Query parameter

| Tên            | Kiểu    | Bắt buộc | Mặc định | Quy tắc |
| -------------- | ------- | -------- | -------- | ------- |
| `lock_version` | integer | Có       | -        | Từ 0    |

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`204`, không có nội dung.

### 6.2 Định nghĩa trường

Không áp dụng.

### 6.3 Mã lỗi

| Status | `code`                      | Khi nào                                                                 | `field` / `message_key`              | Frontend xử lý               |
| ------ | --------------------------- | ----------------------------------------------------------------------- | ------------------------------------ | ---------------------------- |
| 400    | `BAD_REQUEST`               | `id` không phải số nguyên từ 1 tới 2.147.483.647                        | -                                    | Thông báo lỗi chung          |
| 403    | `FORBIDDEN`                 | Người bị thao tác có quyền mà người gọi không có, hoặc là `SUPER_ADMIN` | -                                    | Thông báo nổi                |
| 404    | `NOT_FOUND`                 | Không tồn tại, hoặc ngoài phạm vi ở mục 9                               | -                                    | Thông báo, tải lại danh sách |
| 409    | `DB_OPTIMISTIC_LOCK_FAILED` | `lock_version` đã cũ                                                    | `lock_version` / `optimistic_lock`   | Thông báo, tải lại dữ liệu   |
| 422    | `VALIDATION_FAILED`         | Sai quy tắc 5.2 hoặc có trường lạ                                       | Tên trường / `validation.*`          | Lỗi dưới ô                   |
| 422    | `BUSINESS_RULE_CONFLICT`    | Thao tác trên chính mình                                                | `id` / `business.cannot_change_self` | Thông báo nổi                |
| 422    | `BUSINESS_RULE_CONFLICT`    | Đây là `SUPER_ADMIN` cuối cùng đang hoạt động                           | `id` / `business.last_super_admin`   | Thông báo nổi                |
| 422    | `BUSINESS_RULE_CONFLICT`    | **Từ M3, M4.** Đã có shop hoặc đơn hàng                                 | `id` / `business.user_has_data`      | Thông báo nổi, gợi ý khóa    |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                                                                                       | Áp dụng thế nào ở API này |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| [USER-04 → USER-06](../../business-rules/02-identity.md), [USER-08](../../business-rules/02-identity.md), [USER-09](../../business-rules/02-identity.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                          | Phạm vi dữ liệu |
| -------------------------------- | --------------- |
| Nhân viên có quyền `user.manage` | Toàn sàn        |

## 10. Xử lý

### 10.1 Các bước

Trước khi khóa, xóa hoặc gỡ role của một `SUPER_ADMIN`: khóa dòng role `SUPER_ADMIN` bằng `FOR UPDATE`, rồi mới đếm số người còn lại. Không khóa thì hai người cùng lúc khóa lẫn nhau, và hệ thống không còn ai quản trị.

### 10.2 Transaction và khóa

Một transaction.

### 10.3 Bảng đọc và ghi

| Bảng                  | Thao tác            | Điều kiện            |
| --------------------- | ------------------- | -------------------- |
| `mst_user`            | UPDATE `deleted_at` | `id`, `lock_version` |
| `tmp_refresh_token`   | UPDATE `revoked_at` | Mọi phiên            |
| `mst_shop`, `t_order` | EXISTS              | Qua `public-api`     |
| `t_audit_log`         | INSERT              | `user.deleted`       |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Ghi `t_audit_log` trong cùng transaction: ai làm, với ai, giá trị trước và sau. Không ghi mật khẩu.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-USER-004, TC-USER-005. Có feature test trong `staff.spec.ts` của `shoplite-api`.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
