# AD-11-API-01: Danh sách role

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-11-API-01 |
| Khu vực    | admin        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                                                       |
| ------------------- | ---------------------------------------------------------------------------------------------- |
| Màn hình dùng       | [AD-11](../../screen/admin/AD-11-role-list.md), [AD-09](../../screen/admin/AD-09-user-list.md) |
| Module / bảng chính | `identity` / `mst_role`, `mst_role_permission`                                                 |
| Loại                | Đọc                                                                                            |
| Idempotency         | Không áp dụng                                                                                  |
| Chống ghi đè        | Không áp dụng                                                                                  |

### 3.2 Mô tả

Trả mọi role kèm quyền và số người dùng. Không phân trang, vì số role ít.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/admin/roles
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

| Tên          | Kiểu    | Bắt buộc | Mặc định | Quy tắc                                                                                            |
| ------------ | ------- | -------- | -------- | -------------------------------------------------------------------------------------------------- |
| `assignable` | boolean | Không    | `false`  | `true` thì chỉ trả role **người gọi gán được**: bỏ `BUYER`, `SELLER` và role có quyền cao hơn mình |

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{
  "data": [{ "id": 6, "code": "CUSTOMER_SUPPORT", "…": "như AD-11-API-02" }]
}
```

### 6.2 Định nghĩa trường

Mỗi phần tử:

| Trường                              | Cột DB                | Kiểu              | Cho null | Mô tả                                                                           |
| ----------------------------------- | --------------------- | ----------------- | -------- | ------------------------------------------------------------------------------- |
| `id`, `code`, `name`, `description` | Cùng tên              | -                 | Không    |                                                                                 |
| `is_system`                         | `is_system`           | boolean           | Không    | `true` thì không sửa, không xóa được                                            |
| `permissions`                       | `mst_role_permission` | array             | Không    | Mã quyền, xếp theo thứ tự trong danh sách quyền. `SUPER_ADMIN` trả đủ mọi quyền |
| `user_count`                        | `mst_user_role`       | integer           | Không    | Người dùng chưa xóa                                                             |
| `lock_version`, `updated_at`        | Cùng tên              | integer, datetime | Không    |                                                                                 |

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                                  | `field` / `message_key`      | Frontend xử lý     |
| ------ | ------------------- | ---------------------------------------- | ---------------------------- | ------------------ |
| 422    | `VALIDATION_FAILED` | Query sai quy tắc 4.4 hoặc có tham số lạ | Tên tham số / `validation.*` | Hiện khung lỗi tải |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

Không áp dụng.

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                                                                                | Phạm vi dữ liệu |
| -------------------------------------------------------------------------------------- | --------------- |
| Nhân viên có quyền `role.view`. Với `assignable=true` thì `user.assign_role` cũng được | Mọi role        |

## 10. Xử lý

### 10.1 Các bước

Role hệ thống đứng trước, rồi theo tên.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng                              | Thao tác             | Điều kiện            |
| --------------------------------- | -------------------- | -------------------- |
| `mst_role`, `mst_role_permission` | SELECT               | `deleted_at IS NULL` |
| `mst_user_role`                   | COUNT theo `role_id` | -                    |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Chưa có test case riêng.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
