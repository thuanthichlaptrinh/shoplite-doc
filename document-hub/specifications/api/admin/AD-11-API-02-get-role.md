# AD-11-API-02: Chi tiết role

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-11-API-02 |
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
| Loại                | Đọc                                            |
| Idempotency         | Không áp dụng                                  |
| Chống ghi đè        | Không áp dụng                                  |

### 3.2 Mô tả

Trả một role kèm quyền.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/admin/roles/{id}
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

| Status | `code`        | Khi nào                                          | `field` / `message_key` | Frontend xử lý               |
| ------ | ------------- | ------------------------------------------------ | ----------------------- | ---------------------------- |
| 400    | `BAD_REQUEST` | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                       | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`   | Không tồn tại, hoặc ngoài phạm vi ở mục 9        | -                       | Thông báo, tải lại danh sách |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

Không áp dụng.

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                        | Phạm vi dữ liệu |
| ------------------------------ | --------------- |
| Nhân viên có quyền `role.view` | Toàn sàn        |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng                              | Thao tác | Điều kiện                  |
| --------------------------------- | -------- | -------------------------- |
| `mst_role`, `mst_role_permission` | SELECT   | `id`, `deleted_at IS NULL` |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Chưa có test tự động riêng.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
