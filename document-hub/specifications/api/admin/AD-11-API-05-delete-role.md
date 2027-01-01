# AD-11-API-05: Xóa role

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-11-API-05 |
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
| Màn hình dùng       | [AD-11](../../screen/admin/AD-11-role-list.md) |
| Module / bảng chính | `identity` / `mst_role`, `mst_role_permission` |
| Loại                | Ghi, xóa mềm                                   |
| Idempotency         | Gửi lại nhận 404                               |
| Chống ghi đè        | `lock_version` trên query                      |

### 3.2 Mô tả

Xóa role không còn ai giữ.

## 4. Endpoint

### 4.1 Endpoint

```http
DELETE /api/v1/admin/roles/{id}?lock_version={n}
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

| Status | `code`                      | Khi nào                                          | `field` / `message_key`                       | Frontend xử lý               |
| ------ | --------------------------- | ------------------------------------------------ | --------------------------------------------- | ---------------------------- |
| 400    | `BAD_REQUEST`               | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                                             | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`                 | Không tồn tại, hoặc ngoài phạm vi ở mục 9        | -                                             | Thông báo, tải lại danh sách |
| 409    | `DB_OPTIMISTIC_LOCK_FAILED` | `lock_version` đã cũ                             | `lock_version` / `optimistic_lock`            | Thông báo, tải lại dữ liệu   |
| 422    | `VALIDATION_FAILED`         | Sai quy tắc 5.2 hoặc có trường lạ                | Tên trường / `validation.*`                   | Lỗi dưới ô                   |
| 422    | `BUSINESS_RULE_CONFLICT`    | Là role hệ thống                                 | `id` / `business.system_role`                 | Thông báo nổi                |
| 422    | `BUSINESS_RULE_CONFLICT`    | Còn người dùng                                   | `id` / `business.role_in_use`, `params.count` | Báo còn bao nhiêu người      |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                             | Áp dụng thế nào ở API này |
| ---------------------------------------------------------------------------------------------- | ------------------------- |
| [ROLE-02](../../business-rules/02-identity.md), [ROLE-04](../../business-rules/02-identity.md) | Áp dụng đầy đủ            |
| [USER-09](../../business-rules/02-identity.md)                                                 | Ghi nhật ký               |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                          | Phạm vi dữ liệu |
| -------------------------------- | --------------- |
| Nhân viên có quyền `role.manage` | Toàn sàn        |

## 10. Xử lý

### 10.1 Các bước

Khóa dòng role bằng `FOR UPDATE` **trước** khi đếm người dùng. [AD-09-API-08](AD-09-API-08-assign-roles.md) giữ `FOR SHARE` trên cùng dòng, nên không ai gán được role này trong lúc đang xóa.

### 10.2 Transaction và khóa

Một transaction.

### 10.3 Bảng đọc và ghi

| Bảng            | Thao tác                                 | Điều kiện            |
| --------------- | ---------------------------------------- | -------------------- |
| `mst_role`      | SELECT … FOR UPDATE, UPDATE `deleted_at` | `id`, `lock_version` |
| `mst_user_role` | COUNT                                    | `role_id`            |
| `t_audit_log`   | INSERT                                   | `role.deleted`       |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Ghi `t_audit_log` trong cùng transaction: ai làm, với ai, giá trị trước và sau. Không ghi mật khẩu.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-ROLE-003. Có feature test trong `staff.spec.ts` của `shoplite-api`.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
