# AD-02-API-02: Chi tiết sản phẩm

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-02-API-02 |
| Khu vực    | admin        |
| Trạng thái | Đã gỡ ở M3   |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung                                    |
| ------- | ---------- | ------------------------------------------- |
| v0.1    | 2027-01-01 | Bản đầu tiên                                |
| v1.0    | 2027-01-01 | Sửa theo code đã làm                        |
| v1.1    | 2027-01-02 | Gỡ khỏi code, người bán tự quản lý sản phẩm |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                          |
| ------------------- | ------------------------------------------------- |
| Màn hình dùng       | [AD-02](../../screen/admin/AD-02-product-list.md) |
| Module / bảng chính | `catalog` / `mst_product`                         |
| Loại                | Đọc                                               |
| Idempotency         | Không áp dụng                                     |
| Chống ghi đè        | Không áp dụng. Trả `lock_version` để dùng khi sửa |

### 3.2 Mô tả

Trả một sản phẩm chưa xóa, kèm mô tả, để mở form sửa. Gỡ ở M3, khi người bán tự sửa sản phẩm.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/admin/products/{id}
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

| Tên  | Kiểu    | Mô tả            |
| ---- | ------- | ---------------- |
| `id` | integer | Sản phẩm cần xem |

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
    "id": 10,
    "category_id": 2,
    "category_name": "Điện thoại",
    "name": "Điện thoại Lite Mini pin 5000mAh",
    "slug": "dien-thoai-lite-mini-pin-5000mah",
    "description": "Màn hình 6.1 inch, sạc nhanh 20W.",
    "price": 3590000,
    "stock": 64,
    "lock_version": 0,
    "created_at": "2027-01-01T10:12:02.854Z",
    "updated_at": "2027-01-01T10:12:02.854Z"
  }
}
```

### 6.2 Định nghĩa trường

| Trường               | Cột DB              | Kiểu     | Cho null | Mô tả                                        |
| -------------------- | ------------------- | -------- | -------- | -------------------------------------------- |
| `data.id`            | `id`                | integer  | Không    |                                              |
| `data.category_id`   | `category_id`       | integer  | Không    |                                              |
| `data.category_name` | `mst_category.name` | string   | Không    | Lấy bằng JOIN, không gọi riêng cho từng dòng |
| `data.name`          | `name`              | string   | Không    |                                              |
| `data.slug`          | `slug`              | string   | Không    |                                              |
| `data.price`         | `price`             | integer  | Không    | Đơn vị đồng                                  |
| `data.stock`         | `stock`             | integer  | Không    |                                              |
| `data.lock_version`  | `lock_version`      | integer  | Không    | Gửi lại khi sửa, xóa                         |
| `data.created_at`    | `created_at`        | datetime | Không    |                                              |
| `data.updated_at`    | `updated_at`        | datetime | Không    |                                              |
| `data.description`   | `description`       | string   | Có       | Không có trong danh sách vì có thể dài       |

### 6.3 Mã lỗi

| Status | `code`        | Khi nào                                          | `field` / `message_key` | Frontend xử lý                          |
| ------ | ------------- | ------------------------------------------------ | ----------------------- | --------------------------------------- |
| 400    | `BAD_REQUEST` | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                       | Thông báo lỗi chung                     |
| 404    | `NOT_FOUND`   | Không tồn tại hoặc đã xóa                        | -                       | Thông báo, đóng form, tải lại danh sách |

## 7. Validation

Chỉ kiểm tra `id` là số nguyên từ 1 tới 2.147.483.647.

## 8. Quy tắc nghiệp vụ

Không áp dụng.

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                           | Phạm vi dữ liệu       |
| --------------------------------- | --------------------- |
| Nhân viên có quyền `product.view` | Mọi sản phẩm chưa xóa |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng          | Thao tác                  | Điều kiện                  |
| ------------- | ------------------------- | -------------------------- |
| `mst_product` | SELECT kèm `mst_category` | `id`, `deleted_at IS NULL` |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Có feature test trong `product.spec.ts` của `shoplite-api`: sản phẩm đã xóa trả 404, `id` quá lớn trả 400.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
