# SE-03-API-01: Sản phẩm của shop

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | SE-03-API-01 |
| Khu vực    | seller       |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                              |
| ------------------- | --------------------------------------------------------------------- |
| Màn hình dùng       | [SE-03](../../screen/seller/SE-03-product-list.md)                    |
| Module / bảng chính | `catalog` / `mst_product`, `mst_product_variant`, `mst_product_image` |
| Loại                | Đọc                                                                   |
| Idempotency         | Không áp dụng                                                         |
| Chống ghi đè        | Không áp dụng                                                         |

### 3.2 Mô tả

Trả sản phẩm của shop theo tab, từ khóa, danh mục.

| Tab        | Gồm                                       |
| ---------- | ----------------------------------------- |
| `all`      | Mọi sản phẩm chưa xóa                     |
| `selling`  | `PUBLISHED`, không bị ẩn, còn hàng        |
| `sold_out` | `PUBLISHED`, không bị ẩn, tổng kho bằng 0 |
| `draft`    | `DRAFT`, không bị ẩn                      |
| `hidden`   | Bị admin ẩn                               |

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/seller/products
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

| Tên           | Kiểu    | Bắt buộc | Mặc định      | Quy tắc                                                                                                  |
| ------------- | ------- | -------- | ------------- | -------------------------------------------------------------------------------------------------------- |
| `page`        | integer | Không    | 1             | Từ 1                                                                                                     |
| `per_page`    | integer | Không    | 20            | 1 tới 100                                                                                                |
| `tab`         | string  | Không    | `all`         | Xem mục 3.2                                                                                              |
| `keyword`     | string  | Không    | -             | Tối đa 100; bỏ khoảng trắng hai đầu; không phân biệt hoa thường. Khớp một phần tên hoặc SKU của biến thể |
| `category_id` | integer | Không    | -             | Từ 1. Gồm cả danh mục con cháu                                                                           |
| `sort`        | string  | Không    | `-updated_at` | `-updated_at`, `name`, `-sold_count`, `stock`. Bằng nhau thì theo `id` giảm dần                          |

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{
  "data": [{ "id": 31, "name": "Áo thun cotton cổ tròn", "…": "như SE-04-API-01" }],
  "meta": { "total": 25, "page": 1, "per_page": 20, "total_pages": 2 }
}
```

### 6.2 Định nghĩa trường

Mỗi phần tử như `data` của [SE-04-API-01](SE-04-API-01-get-product.md), đủ cả biến thể để bảng mở rộng được dòng.

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                                  | `field` / `message_key`      | Frontend xử lý     |
| ------ | ------------------- | ---------------------------------------- | ---------------------------- | ------------------ |
| 422    | `VALIDATION_FAILED` | Query sai quy tắc 4.4 hoặc có tham số lạ | Tên tham số / `validation.*` | Hiện khung lỗi tải |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                       | Áp dụng thế nào ở API này        |
| ---------------------------------------------------------------------------------------- | -------------------------------- |
| [PRD-10](../../business-rules/01-catalog.md), [SHOP-06](../../business-rules/03-shop.md) | Luôn lọc theo shop của người gọi |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò  | Phạm vi dữ liệu                                                              |
| -------- | ---------------------------------------------------------------------------- |
| `SELLER` | Chỉ dữ liệu của shop mình. Shop lấy từ người đăng nhập, không nhận `shop_id` |

## 10. Xử lý

### 10.1 Các bước

Lấy trang sản phẩm, rồi lấy biến thể và ảnh của cả trang bằng `WHERE product_id IN (…)`. Tổng cộng 4 câu truy vấn, không tăng theo số dòng.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng                                       | Thao tác      | Điều kiện                               |
| ------------------------------------------ | ------------- | --------------------------------------- |
| `mst_product`                              | SELECT, COUNT | `shop_id`, `deleted_at IS NULL`, bộ lọc |
| `mst_product_variant`, `mst_product_image` | SELECT        | Các sản phẩm trong trang                |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-SHOP-001. Cần thử thêm: tìm theo SKU không làm trùng dòng khi nhiều biến thể cùng khớp.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
