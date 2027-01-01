# BU-04-API-01: Chi tiết sản phẩm cho người mua

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | BU-04-API-01 |
| Khu vực    | buyer        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                              |
| ------------------- | --------------------------------------------------------------------- |
| Màn hình dùng       | [BU-04](../../screen/buyer/BU-04-product-detail.md)                   |
| Module / bảng chính | `catalog` / `mst_product`, `mst_product_variant`, `mst_product_image` |
| Loại                | Đọc                                                                   |
| Idempotency         | Không áp dụng                                                         |
| Chống ghi đè        | Không áp dụng                                                         |

### 3.2 Mô tả

Trả sản phẩm đang bán, các biến thể đang bật và thông tin ngắn của shop.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/buyer/products/{id}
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
    "id": 31,
    "name": "Áo thun cotton cổ tròn",
    "slug": "ao-thun-cotton-co-tron-31",
    "category_id": 1,
    "description": "Vải 100% cotton.",
    "images": ["https://cdn.example.com/p/31/1.webp"],
    "price": 89000,
    "option_name": "Kích cỡ",
    "variants": [{ "id": 310, "name": "S", "price": 89000, "stock": 120 }],
    "sold_count": 36,
    "rating": 4.8,
    "review_count": 12,
    "shop": {
      "id": 3,
      "name": "Tiệm Nhà Mây",
      "location": "Hà Nội",
      "product_count": 11,
      "rating": 4.7
    }
  }
}
```

### 6.2 Định nghĩa trường

| Trường                                                                           | Cột DB                         | Kiểu            | Cho null  | Mô tả                                                   |
| -------------------------------------------------------------------------------- | ------------------------------ | --------------- | --------- | ------------------------------------------------------- |
| `data.id`, `name`, `slug`, `category_id`, `description`, `images`, `option_name` | Cùng tên                       | -               | Không     | `images` theo `position`                                |
| `data.price`                                                                     | Nhỏ nhất của biến thể đang bật | integer         | Không     |                                                         |
| `data.variants[]`                                                                | `mst_product_variant`          | array           | Không     | Chỉ biến thể đang bật. Hết hàng vẫn trả, `stock` bằng 0 |
| `data.sold_count`                                                                | Tổng đã giao                   | integer         | Không     | **Từ M4**                                               |
| `data.rating`, `data.review_count`                                               | `t_review`                     | number, integer | Có, Không | **Từ M6.** `null` khi chưa có đánh giá                  |
| `data.shop`                                                                      | `mst_shop`                     | object          | Không     | `rating` có từ M6. Không trả email chủ shop, `status`   |

### 6.3 Mã lỗi

| Status | `code`        | Khi nào                                                                             | `field` / `message_key` | Frontend xử lý       |
| ------ | ------------- | ----------------------------------------------------------------------------------- | ----------------------- | -------------------- |
| 400    | `BAD_REQUEST` | `id` không phải số                                                                  | -                       | Thông báo lỗi chung  |
| 404    | `NOT_FOUND`   | Không tồn tại, là nháp, bị ẩn, đã xóa, hoặc shop bị khóa. **Không phân biệt** lý do | -                       | Trang không tìm thấy |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                                                                     | Áp dụng thế nào ở API này                                                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| [PRD-14](../../business-rules/01-catalog.md), [PRD-19](../../business-rules/01-catalog.md), [SHOP-05](../../business-rules/03-shop.md) | Dùng chung một điều kiện "người mua thấy được" với [BU-01-API-02](BU-01-API-02-list-products.md) và với lúc đặt hàng |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò | Phạm vi dữ liệu              |
| ------- | ---------------------------- |
| Khách   | Sản phẩm người mua thấy được |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng                                       | Thao tác | Điều kiện                                       |
| ------------------------------------------ | -------- | ----------------------------------------------- |
| `mst_product`, `mst_shop`                  | SELECT   | `PUBLISHED`, `hidden_at IS NULL`, shop `ACTIVE` |
| `mst_product_variant`, `mst_product_image` | SELECT   | `product_id`, `is_active`                       |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-SHOP-004.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                                                                                                        | Giả định đang dùng                  |
| --- | ------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- |
| 1   | Giao diện đang hiện thuộc tính, ảnh riêng theo biến thể, số người theo dõi shop. Chưa có quy tắc hay bảng nào cho các phần này | Không trả; giao diện ẩn khi nối API |
