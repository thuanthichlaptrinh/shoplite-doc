# AD-01-API-02: Chi tiết danh mục

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-01-API-02 |
| Khu vực    | admin        |
| Trạng thái | Đã làm       |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung                             |
| ------- | ---------- | ------------------------------------ |
| v1.0    | 2027-01-01 | Bản đầu tiên, viết theo code đang có |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                             |
| ------------------- | ---------------------------------------------------- |
| Màn hình dùng       | Chưa màn nào dùng. AD-01 lấy đủ dữ liệu từ danh sách |
| Module / bảng chính | `catalog` / `mst_category`                           |
| Loại                | Đọc                                                  |
| Idempotency         | Không áp dụng                                        |
| Chống ghi đè        | Không áp dụng                                        |

### 3.2 Mô tả

Trả một danh mục chưa xóa.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/admin/categories/{id}
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

| Tên  | Kiểu    | Mô tả            |
| ---- | ------- | ---------------- |
| `id` | integer | Danh mục cần xem |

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
    "id": 2,
    "parent_id": 1,
    "name": "Điện thoại",
    "slug": "dien-thoai",
    "lock_version": 0,
    "created_at": "2027-01-01T10:12:02.854Z",
    "updated_at": "2027-01-01T10:12:02.854Z"
  }
}
```

### 6.2 Định nghĩa trường

Giống một phần tử `data[]` của [AD-01-API-01, mục 6.2](AD-01-API-01-list-categories.md#62-định-nghĩa-trường).

### 6.3 Mã lỗi

| Status | `code`        | Khi nào                                          | `field` / `message_key` | Frontend xử lý      |
| ------ | ------------- | ------------------------------------------------ | ----------------------- | ------------------- |
| 400    | `BAD_REQUEST` | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                       | Thông báo lỗi chung |
| 404    | `NOT_FOUND`   | Không tồn tại hoặc đã xóa                        | -                       | Thông báo lỗi chung |

## 7. Validation

Chỉ kiểm tra `id` là số nguyên từ 1 tới 2.147.483.647.

## 8. Quy tắc nghiệp vụ

Không áp dụng.

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                                                    | Phạm vi dữ liệu       |
| ---------------------------------------------------------- | --------------------- |
| Nhân viên có quyền `category.view` (từ M2, hiện chưa chặn) | Mọi danh mục chưa xóa |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng           | Thao tác | Điều kiện                  |
| -------------- | -------- | -------------------------- |
| `mst_category` | SELECT   | `id`, `deleted_at IS NULL` |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Chưa có test case riêng, vì chưa màn nào dùng.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
