# SE-04-API-03: Sửa sản phẩm

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | SE-04-API-03 |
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
| Màn hình dùng       | [SE-04](../../screen/seller/SE-04-product-form.md)                    |
| Module / bảng chính | `catalog` / `mst_product`, `mst_product_variant`, `mst_product_image` |
| Loại                | Ghi                                                                   |
| Idempotency         | Không áp dụng                                                         |
| Chống ghi đè        | `lock_version` cho nội dung; kho ghi theo chênh lệch, xem 10.1        |

### 3.2 Mô tả

Thay toàn bộ thông tin, ảnh và biến thể. Trạng thái nháp hoặc đăng bán giữ nguyên.

## 4. Endpoint

### 4.1 Endpoint

```http
PUT /api/v1/seller/products/{id}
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
  "name": "Áo thun cotton cổ tròn",
  "category_id": 1,
  "description": "Vải 100% cotton.",
  "images": ["https://cdn.example.com/p/tmp/1.webp"],
  "option_name": "Kích cỡ",
  "variants": [
    {
      "id": 310,
      "name": "S",
      "sku": "AT-S",
      "price": 89000,
      "stock": 150,
      "stock_base": 120,
      "is_active": true
    }
  ],
  "lock_version": 0
}
```

### 5.2 Định nghĩa trường

| Trường                  | Cột DB                | Kiểu    | Bắt buộc    | Cho null | Quy tắc                                                                                                  |
| ----------------------- | --------------------- | ------- | ----------- | -------- | -------------------------------------------------------------------------------------------------------- |
| `name`                  | `name`                | string  | Có          | Không    | Tối đa 200; bỏ khoảng trắng hai đầu                                                                      |
| `category_id`           | `category_id`         | integer | Có          | Không    | Danh mục chưa xóa                                                                                        |
| `description`           | `description`         | string  | Có          | Không    | Tối đa 5000                                                                                              |
| `images`                | `mst_product_image`   | array   | Có          | Không    | 0 tới 9 URL, không trùng, **do chính shop này tải lên** qua [SE-04-API-04](SE-04-API-04-upload-image.md) |
| `option_name`           | `option_name`         | string  | Có          | Không    | Tối đa 50. Rỗng thì phải có đúng 1 biến thể                                                              |
| `variants`              | `mst_product_variant` | array   | Có          | Không    | 1 tới 50 phần tử                                                                                         |
| `variants[].id`         | `id`                  | integer | Không       | Không    | Chỉ khi sửa. Thiếu là biến thể mới; phải thuộc sản phẩm này                                              |
| `variants[].name`       | `name`                | string  | Có          | Không    | Tối đa 50, không trùng trong sản phẩm                                                                    |
| `variants[].sku`        | `sku`                 | string  | Có          | Có       | Tối đa 50, duy nhất trong shop. Trống gửi `null`                                                         |
| `variants[].price`      | `price`               | integer | Có          | Không    | 1 tới 1.000.000.000                                                                                      |
| `variants[].stock`      | `stock`               | integer | Có          | Không    | 0 tới 1.000.000                                                                                          |
| `variants[].is_active`  | `is_active`           | boolean | Có          | Không    | Tắt thì người mua không chọn được                                                                        |
| `variants[].stock_base` | -                     | integer | Khi có `id` | Không    | Số kho người bán nhìn thấy lúc mở form                                                                   |
| `lock_version`          | `lock_version`        | integer | Có          | Không    | Đúng số đã đọc lúc mở form                                                                               |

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
    "id": 31,
    "name": "Áo thun cotton cổ tròn",
    "category_id": 1,
    "description": "Vải 100% cotton.",
    "status": "DRAFT",
    "is_hidden": false,
    "images": ["https://cdn.example.com/p/31/1.webp"],
    "option_name": "Kích cỡ",
    "variants": [
      {
        "id": 310,
        "name": "S",
        "sku": "AT-S",
        "price": 89000,
        "stock": 120,
        "is_active": true,
        "is_sold": false
      }
    ],
    "sold_count": 0,
    "lock_version": 1,
    "updated_at": "2027-01-01T10:12:02.854Z"
  }
}
```

### 6.2 Định nghĩa trường

Như [SE-04-API-01](SE-04-API-01-get-product.md).

### 6.3 Mã lỗi

| Status | `code`                      | Khi nào                                              | `field` / `message_key`                                                       | Frontend xử lý                  |
| ------ | --------------------------- | ---------------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------- |
| 400    | `BAD_REQUEST`               | `id` không phải số nguyên từ 1 tới 2.147.483.647     | -                                                                             | Thông báo lỗi chung             |
| 400    | `BAD_REQUEST`               | JSON hỏng                                            | -                                                                             | Thông báo lỗi chung             |
| 404    | `NOT_FOUND`                 | Không tồn tại, hoặc ngoài phạm vi ở mục 9            | -                                                                             | Thông báo, tải lại danh sách    |
| 409    | `DB_OPTIMISTIC_LOCK_FAILED` | `lock_version` đã cũ                                 | `lock_version` / `optimistic_lock`                                            | Thông báo, tải lại dữ liệu      |
| 422    | `VALIDATION_FAILED`         | Sai quy tắc 5.2 hoặc có trường lạ                    | Tên trường / `validation.*`                                                   | Lỗi dưới ô                      |
| 422    | `VALIDATION_FAILED`         | SKU trùng trong form hoặc với sản phẩm khác của shop | `variants.0.sku` / `validation.unique`                                        | Lỗi dưới đúng ô của dòng đó     |
| 422    | `BUSINESS_RULE_CONFLICT`    | Danh mục không tồn tại                               | `category_id` / `business.category_not_found`                                 | Lỗi dưới ô                      |
| 422    | `BUSINESS_RULE_CONFLICT`    | Ảnh không do shop này tải lên                        | `images` / `business.image_not_found`                                         | Lỗi ở ô ảnh                     |
| 422    | `BUSINESS_RULE_CONFLICT`    | Bỏ biến thể đã có trong đơn                          | `id` / `business.variant_has_orders`                                          | Thông báo nổi                   |
| 422    | `BUSINESS_RULE_CONFLICT`    | Đang đăng bán mà bỏ hết ảnh hoặc tắt hết biến thể    | `images` / `business.image_required`, hoặc `id` / `business.variant_required` | Lỗi ở ô ảnh, hoặc thông báo nổi |
| 422    | `BUSINESS_RULE_CONFLICT`    | Giảm kho nhiều hơn số còn lại                        | `variants.0.stock` / `business.stock_below_zero`                              | Lỗi dưới ô kho                  |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                                                                                | Áp dụng thế nào ở API này                         |
| ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| [PRD-10 → PRD-13](../../business-rules/01-catalog.md), [PRD-16](../../business-rules/01-catalog.md), [PRD-17](../../business-rules/01-catalog.md) | Áp dụng đầy đủ                                    |
| [PRD-15](../../business-rules/01-catalog.md)                                                                                                      | Sản phẩm đang bán phải luôn đủ điều kiện đăng bán |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò  | Phạm vi dữ liệu                                                              |
| -------- | ---------------------------------------------------------------------------- |
| `SELLER` | Chỉ dữ liệu của shop mình. Shop lấy từ người đăng nhập, không nhận `shop_id` |

## 10. Xử lý

### 10.1 Các bước

**Kho không được ghi đè.** Form mở lúc kho là 120; trong khi người bán sửa, có người mua 5 cái, kho còn 115. Ghi thẳng 150 sẽ làm mất 5 cái đã bán. Vì vậy:

1. Khóa các biến thể `FOR UPDATE`, theo `id` tăng dần, cùng thứ tự với đặt hàng để không khóa chéo.
2. Kho mới = kho hiện tại + (`stock` − `stock_base`). Ví dụ trên: 115 + 30 = 145.
3. Kết quả âm thì trả 422.

Đặt hàng không làm tăng `lock_version` của sản phẩm. Nếu có, shop bán chạy sẽ không bao giờ lưu được form.

### 10.2 Transaction và khóa

Một transaction: cập nhật sản phẩm có điều kiện `lock_version`, rồi thêm, sửa, xóa biến thể và ảnh.

### 10.3 Bảng đọc và ghi

| Bảng                  | Thao tác                                         | Điều kiện                       |
| --------------------- | ------------------------------------------------ | ------------------------------- |
| `mst_product`         | UPDATE, `lock_version + 1`                       | `id`, `shop_id`, `lock_version` |
| `mst_product_variant` | SELECT … FOR UPDATE, rồi INSERT, UPDATE, xóa mềm | `product_id`                    |
| `mst_product_image`   | Xóa và ghi lại                                   | `product_id`                    |
| `t_order_item`        | EXISTS                                           | Biến thể bị bỏ, qua `ordering`  |

### 10.4 Việc làm sau commit

Xóa cache chi tiết sản phẩm (từ M5).

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Ghi `updated_by`.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-SHOP-001, TC-ORD-006. Cần thử thêm: đặt hàng xen giữa lúc mở form và lúc lưu, kho phải đúng.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                       | Giả định đang dùng                                                       |
| --- | --------------------------------------------- | ------------------------------------------------------------------------ |
| 1   | `stock_base` chưa có trong giao diện hiện tại | Thêm khi nối API. Nếu duyệt màn kho SE-09 thì bỏ hẳn ô kho khỏi form sửa |
