# AD-11-API-03: Tạo role

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-11-API-03 |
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
| Idempotency         | Không cần key. Gửi lại bị trùng `code` chặn    |
| Chống ghi đè        | Không áp dụng                                  |

### 3.2 Mô tả

Tạo role mới và chọn quyền cho nó.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/admin/roles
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
{
  "code": "CUSTOMER_SUPPORT",
  "name": "Chăm sóc khách hàng",
  "description": "Tra cứu đơn, khóa shop.",
  "permissions": ["order.view", "shop.view", "shop.moderate"]
}
```

### 5.2 Định nghĩa trường

| Trường        | Cột DB                | Kiểu   | Bắt buộc | Cho null | Quy tắc                                                                              |
| ------------- | --------------------- | ------ | -------- | -------- | ------------------------------------------------------------------------------------ |
| `code`        | `code`                | string | Có       | Không    | `^[A-Z][A-Z0-9_]{1,49}$`, duy nhất. Không đổi được về sau                            |
| `name`        | `name`                | string | Có       | Không    | Tối đa 100, không rỗng, duy nhất                                                     |
| `description` | `description`         | string | Có       | Không    | Tối đa 300. Trống thì gửi chuỗi rỗng                                                 |
| `permissions` | `mst_role_permission` | array  | Có       | Không    | Từ 1 mã, không trùng, phải có trong [AD-11-API-06](AD-11-API-06-list-permissions.md) |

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
    "id": 6,
    "code": "CUSTOMER_SUPPORT",
    "name": "Chăm sóc khách hàng",
    "description": "Tra cứu đơn, khóa shop.",
    "is_system": false,
    "permissions": ["order.view", "shop.view", "shop.moderate"],
    "user_count": 0,
    "lock_version": 0,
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

| Status | `code`                   | Khi nào                           | `field` / `message_key`                          | Frontend xử lý      |
| ------ | ------------------------ | --------------------------------- | ------------------------------------------------ | ------------------- |
| 400    | `BAD_REQUEST`            | JSON hỏng                         | -                                                | Thông báo lỗi chung |
| 422    | `VALIDATION_FAILED`      | Sai quy tắc 5.2 hoặc có trường lạ | Tên trường / `validation.*`                      | Lỗi dưới ô          |
| 422    | `VALIDATION_FAILED`      | Mã hoặc tên đã có                 | `code` hoặc `name` / `validation.unique`         | Lỗi dưới ô          |
| 422    | `BUSINESS_RULE_CONFLICT` | Chọn quyền mà mình không có       | `permissions` / `business.permission_escalation` | Lỗi ở bảng quyền    |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                                                                             | Áp dụng thế nào ở API này |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| [ROLE-01](../../business-rules/02-identity.md), [ROLE-03](../../business-rules/02-identity.md), [ROLE-05](../../business-rules/02-identity.md) | Áp dụng đầy đủ            |
| [USER-09](../../business-rules/02-identity.md)                                                                                                 | Ghi nhật ký               |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                          | Phạm vi dữ liệu |
| -------------------------------- | --------------- |
| Nhân viên có quyền `role.manage` | Toàn sàn        |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Một transaction.

### 10.3 Bảng đọc và ghi

| Bảng                              | Thao tác | Điều kiện           |
| --------------------------------- | -------- | ------------------- |
| `mst_role`, `mst_role_permission` | INSERT   | `is_system = false` |
| `t_audit_log`                     | INSERT   | `role.created`      |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Ghi `t_audit_log` trong cùng transaction: ai làm, với ai, giá trị trước và sau. Không ghi mật khẩu.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-ROLE-001, TC-ROLE-002. Có feature test trong `staff.spec.ts` của `shoplite-api`.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                        | Giả định đang dùng                                                                 |
| --- | ---------------------------------------------- | ---------------------------------------------------------------------------------- |
| 1   | Có tự thêm quyền xem khi chọn quyền sửa không? | Giao diện tự chọn kèm; server không tự thêm, để danh sách lưu đúng những gì đã gửi |
