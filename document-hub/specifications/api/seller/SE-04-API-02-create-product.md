# SE-04-API-02: Thêm sản phẩm

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | SE-04-API-02 |
| Khu vực    | seller       |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                                |
| ------------------- | ----------------------------------------------------------------------- |
| Màn hình dùng       | [SE-04](../../screen/seller/SE-04-product-form.md)                      |
| Module / bảng chính | `catalog` / `mst_product`, `mst_product_variant`, `mst_product_image`   |
| Loại                | Ghi                                                                     |
| Idempotency         | Không có. Bấm hai lần tạo hai bản nháp; giao diện khóa nút khi đang gửi |
| Chống ghi đè        | Không áp dụng                                                           |

### 3.2 Mô tả

Tạo sản phẩm cùng ảnh và biến thể. **Luôn tạo bản nháp**; muốn bán thì gọi tiếp [SE-03-API-03](SE-03-API-03-publish-product.md). Tách hai bước để nội dung đã nhập không mất khi chưa đủ điều kiện đăng bán.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/seller/products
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
  "name": "Áo thun cotton cổ tròn",
  "category_id": 1,
  "description": "Vải 100% cotton.",
  "images": ["https://cdn.example.com/p/tmp/1.webp"],
  "option_name": "Kích cỡ",
  "variants": [{ "name": "S", "sku": "AT-S", "price": 89000, "stock": 120, "is_active": true }]
}
```

### 5.2 Định nghĩa trường

| Trường                 | Cột DB                | Kiểu    | Bắt buộc | Cho null | Quy tắc                                                                                                  |
| ---------------------- | --------------------- | ------- | -------- | -------- | -------------------------------------------------------------------------------------------------------- |
| `name`                 | `name`                | string  | Có       | Không    | Tối đa 200; bỏ khoảng trắng hai đầu                                                                      |
| `category_id`          | `category_id`         | integer | Có       | Không    | Danh mục chưa xóa                                                                                        |
| `description`          | `description`         | string  | Có       | Không    | Tối đa 5000                                                                                              |
| `images`               | `mst_product_image`   | array   | Có       | Không    | 0 tới 9 URL, không trùng, **do chính shop này tải lên** qua [SE-04-API-04](SE-04-API-04-upload-image.md) |
| `option_name`          | `option_name`         | string  | Có       | Không    | Tối đa 50. Rỗng thì phải có đúng 1 biến thể                                                              |
| `variants`             | `mst_product_variant` | array   | Có       | Không    | 1 tới 50 phần tử                                                                                         |
| `variants[].id`        | `id`                  | integer | Không    | Không    | Chỉ khi sửa. Thiếu là biến thể mới; phải thuộc sản phẩm này                                              |
| `variants[].name`      | `name`                | string  | Có       | Không    | Tối đa 50, không trùng trong sản phẩm                                                                    |
| `variants[].sku`       | `sku`                 | string  | Có       | Có       | Tối đa 50, duy nhất trong shop. Trống gửi `null`                                                         |
| `variants[].price`     | `price`               | integer | Có       | Không    | 1 tới 1.000.000.000                                                                                      |
| `variants[].stock`     | `stock`               | integer | Có       | Không    | 0 tới 1.000.000                                                                                          |
| `variants[].is_active` | `is_active`           | boolean | Có       | Không    | Tắt thì người mua không chọn được                                                                        |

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
    "lock_version": 0,
    "updated_at": "2027-01-01T10:12:02.854Z"
  }
}
```

### 6.2 Định nghĩa trường

Như [SE-04-API-01](SE-04-API-01-get-product.md).

### 6.3 Mã lỗi

| Status | `code`                   | Khi nào                                              | `field` / `message_key`                       | Frontend xử lý              |
| ------ | ------------------------ | ---------------------------------------------------- | --------------------------------------------- | --------------------------- |
| 400    | `BAD_REQUEST`            | JSON hỏng                                            | -                                             | Thông báo lỗi chung         |
| 422    | `VALIDATION_FAILED`      | Sai quy tắc 5.2 hoặc có trường lạ                    | Tên trường / `validation.*`                   | Lỗi dưới ô                  |
| 422    | `VALIDATION_FAILED`      | SKU trùng trong form hoặc với sản phẩm khác của shop | `variants.0.sku` / `validation.unique`        | Lỗi dưới đúng ô của dòng đó |
| 422    | `BUSINESS_RULE_CONFLICT` | Danh mục không tồn tại                               | `category_id` / `business.category_not_found` | Lỗi dưới ô                  |
| 422    | `BUSINESS_RULE_CONFLICT` | Ảnh không do shop này tải lên                        | `images` / `business.image_not_found`         | Lỗi ở ô ảnh                 |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                                                                                | Áp dụng thế nào ở API này |
| ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| [PRD-01](../../business-rules/01-catalog.md), [PRD-10 → PRD-13](../../business-rules/01-catalog.md), [PRD-16](../../business-rules/01-catalog.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò  | Phạm vi dữ liệu                                                              |
| -------- | ---------------------------------------------------------------------------- |
| `SELLER` | Chỉ dữ liệu của shop mình. Shop lấy từ người đăng nhập, không nhận `shop_id` |

## 10. Xử lý

### 10.1 Các bước

1. Khóa danh mục `FOR SHARE`, như [AD-02-API-03](../admin/AD-02-API-03-create-product.md).
2. Thêm sản phẩm, biến thể, ảnh.
3. Đánh dấu ảnh là đã dùng, để tác vụ dọn ảnh không xóa nhầm.

### 10.2 Transaction và khóa

Một transaction. SKU trùng do unique index (`shop_id`, `sku`) chặn. Bảng biến thể vì vậy có cột `shop_id` chép từ sản phẩm.

### 10.3 Bảng đọc và ghi

| Bảng                                                      | Thao tác           | Điều kiện            |
| --------------------------------------------------------- | ------------------ | -------------------- |
| `mst_category`                                            | SELECT … FOR SHARE | `deleted_at IS NULL` |
| `mst_product`, `mst_product_variant`, `mst_product_image` | INSERT             | `status = DRAFT`     |
| `tmp_upload`                                              | UPDATE `used_at`   | `url`, `shop_id`     |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Ghi `created_by`.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Cần thử: 2 dòng cùng SKU; 51 biến thể; ảnh của shop khác.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                                                                                  | Giả định đang dùng                                              |
| --- | -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| 1   | PRD-01 yêu cầu `slug` nhưng form người bán không có ô này                                                | Server tự sinh từ tên, thêm `id` ở cuối nên không bao giờ trùng |
| 2   | Cần thêm bảng `tmp_upload` (`url`, `shop_id`, `used_at`, `created_at`) và cột `option_name`, `is_active` | Thêm ở migration M3                                             |
