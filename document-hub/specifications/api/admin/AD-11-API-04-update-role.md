# AD-11-API-04: Sửa role

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-11-API-04 |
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
| Loại                | Ghi                                            |
| Idempotency         | Không áp dụng                                  |
| Chống ghi đè        | `lock_version`                                 |

### 3.2 Mô tả

Sửa tên, mô tả và thay toàn bộ quyền của role. Ảnh hưởng ngay tới mọi người giữ role này.

## 4. Endpoint

### 4.1 Endpoint

```http
PUT /api/v1/admin/roles/{id}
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
{
  "name": "Chăm sóc khách hàng",
  "description": "Tra cứu đơn.",
  "permissions": ["order.view", "shop.view"],
  "lock_version": 0
}
```

### 5.2 Định nghĩa trường

| Trường         | Cột DB                | Kiểu    | Bắt buộc | Cho null | Quy tắc                                                                              |
| -------------- | --------------------- | ------- | -------- | -------- | ------------------------------------------------------------------------------------ |
| `name`         | `name`                | string  | Có       | Không    | Tối đa 100, không rỗng, duy nhất                                                     |
| `description`  | `description`         | string  | Có       | Không    | Tối đa 300. Trống thì gửi chuỗi rỗng                                                 |
| `permissions`  | `mst_role_permission` | array   | Có       | Không    | Từ 1 mã, không trùng, phải có trong [AD-11-API-06](AD-11-API-06-list-permissions.md) |
| `lock_version` | `lock_version`        | integer | Có       | Không    | Đúng số đã đọc                                                                       |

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
    "id": 6,
    "code": "CUSTOMER_SUPPORT",
    "name": "Chăm sóc khách hàng",
    "description": "Tra cứu đơn, khóa shop.",
    "is_system": false,
    "permissions": ["order.view", "shop.view", "shop.moderate"],
    "user_count": 3,
    "lock_version": 1,
    "updated_at": "2027-01-01T03:00:00.000Z"
  }
}
```

### 6.2 Định nghĩa trường

| Trường                              | Cột DB                | Kiểu              | Cho null | Mô tả                                                                           |
| ----------------------------------- | --------------------- | ----------------- | -------- | ------------------------------------------------------------------------------- |
| `id`, `code`, `name`, `description` | Cùng tên              | -                 | Không    |                                                                                 |
| `is_system`                         | `is_system`           | boolean           | Không    | `true` thì không sửa, không xóa được                                            |
| `permissions`                       | `mst_role_permission` | array             | Không    | Mã quyền, xếp theo thứ tự trong danh sách quyền. `SUPER_ADMIN` trả đủ mọi quyền |
| `user_count`                        | `mst_user_role`       | integer           | Không    | Người dùng chưa xóa                                                             |
| `lock_version`, `updated_at`        | Cùng tên              | integer, datetime | Không    |                                                                                 |

### 6.3 Mã lỗi

| Status | `code`                      | Khi nào                                          | `field` / `message_key`                          | Frontend xử lý               |
| ------ | --------------------------- | ------------------------------------------------ | ------------------------------------------------ | ---------------------------- |
| 400    | `BAD_REQUEST`               | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                                                | Thông báo lỗi chung          |
| 400    | `BAD_REQUEST`               | JSON hỏng                                        | -                                                | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`                 | Không tồn tại, hoặc ngoài phạm vi ở mục 9        | -                                                | Thông báo, tải lại danh sách |
| 409    | `DB_OPTIMISTIC_LOCK_FAILED` | `lock_version` đã cũ                             | `lock_version` / `optimistic_lock`               | Thông báo, tải lại dữ liệu   |
| 422    | `VALIDATION_FAILED`         | Sai quy tắc 5.2 hoặc có trường lạ                | Tên trường / `validation.*`                      | Lỗi dưới ô                   |
| 422    | `VALIDATION_FAILED`         | Mã hoặc tên đã có                                | `code` hoặc `name` / `validation.unique`         | Lỗi dưới ô                   |
| 422    | `BUSINESS_RULE_CONFLICT`    | Chọn quyền mà mình không có                      | `permissions` / `business.permission_escalation` | Lỗi ở bảng quyền             |
| 422    | `BUSINESS_RULE_CONFLICT`    | Là role hệ thống                                 | `id` / `business.system_role`                    | Thông báo nổi                |
| 422    | `BUSINESS_RULE_CONFLICT`    | Role này chính người gọi đang giữ                | `id` / `business.cannot_change_own_role`         | Thông báo nổi                |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                                                                                                                             | Áp dụng thế nào ở API này                                                                             |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| [ROLE-02](../../business-rules/02-identity.md), [ROLE-03](../../business-rules/02-identity.md), [ROLE-05](../../business-rules/02-identity.md), [ROLE-06](../../business-rules/02-identity.md) | Kiểm tra cả quyền được thêm lẫn quyền bị bỏ                                                           |
| [USER-04](../../business-rules/02-identity.md), [USER-09](../../business-rules/02-identity.md)                                                                                                 | Sửa role mình đang giữ cũng là tự đổi quyền, nên bị chặn. `SUPER_ADMIN` được miễn, vì đã có mọi quyền |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                          | Phạm vi dữ liệu |
| -------------------------------- | --------------- |
| Nhân viên có quyền `role.manage` | Toàn sàn        |

## 10. Xử lý

### 10.1 Các bước

Không lưu quyền trong access token, nên không phải thu hồi phiên của ai.

### 10.2 Transaction và khóa

Một transaction: sửa role, ghi lại danh sách quyền, ghi nhật ký quyền trước và sau.

### 10.3 Bảng đọc và ghi

| Bảng                  | Thao tác                      | Điều kiện                                 |
| --------------------- | ----------------------------- | ----------------------------------------- |
| `mst_role`            | UPDATE, `lock_version + 1`    | `id`, `lock_version`, `is_system = false` |
| `mst_role_permission` | INSERT, DELETE phần khác nhau | `role_id`                                 |
| `t_audit_log`         | INSERT                        | `role.updated`                            |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Ghi `t_audit_log` trong cùng transaction: ai làm, với ai, giá trị trước và sau. Không ghi mật khẩu.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-ROLE-002 → TC-ROLE-004. Có feature test trong `staff.spec.ts` của `shoplite-api`.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
