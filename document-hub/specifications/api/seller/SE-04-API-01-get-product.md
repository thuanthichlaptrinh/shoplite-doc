# SE-04-API-01: Chi tiết sản phẩm để sửa

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | SE-04-API-01 |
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
| Loại                | Đọc                                                                   |
| Idempotency         | Không áp dụng                                                         |
| Chống ghi đè        | Không áp dụng                                                         |

### 3.2 Mô tả

Trả sản phẩm của shop kèm ảnh và mọi biến thể, cả biến thể đang tắt.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/seller/products/{id}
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

| Trường                                                         | Cột DB                  | Kiểu              | Cho null | Mô tả                                              |
| -------------------------------------------------------------- | ----------------------- | ----------------- | -------- | -------------------------------------------------- |
| `data.id`, `data.name`, `data.category_id`, `data.description` | Cùng tên                | -                 | Không    |                                                    |
| `data.status`                                                  | `status`                | string            | Không    | `DRAFT`, `PUBLISHED`                               |
| `data.is_hidden`                                               | `hidden_at` có giá trị  | boolean           | Không    | Admin đã ẩn                                        |
| `data.images`                                                  | `mst_product_image.url` | array             | Không    | Theo `position`, ảnh đầu là ảnh bìa                |
| `data.option_name`                                             | `option_name`           | string            | Không    | Chuỗi rỗng khi chỉ có biến thể mặc định            |
| `data.variants[]`                                              | `mst_product_variant`   | array             | Không    | `id`, `name`, `sku`, `price`, `stock`, `is_active` |
| `data.variants[].is_sold`                                      | Có trong `t_order_item` | boolean           | Không    | `true` thì chỉ tắt được, không xóa được            |
| `data.sold_count`                                              | Tổng đã bán             | integer           | Không    | Đơn đã giao. M3 là 0                               |
| `data.lock_version`, `data.updated_at`                         | Cùng tên                | integer, datetime | Không    |                                                    |

### 6.3 Mã lỗi

| Status | `code`        | Khi nào                                          | `field` / `message_key` | Frontend xử lý               |
| ------ | ------------- | ------------------------------------------------ | ----------------------- | ---------------------------- |
| 400    | `BAD_REQUEST` | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                       | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`   | Không tồn tại, hoặc ngoài phạm vi ở mục 9        | -                       | Thông báo, tải lại danh sách |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                       | Áp dụng thế nào ở API này                              |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| [PRD-10](../../business-rules/01-catalog.md), [SHOP-06](../../business-rules/03-shop.md) | Sản phẩm của shop khác trả 404                         |
| [PRD-17](../../business-rules/01-catalog.md)                                             | `is_sold` cho giao diện biết biến thể nào chỉ tắt được |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò  | Phạm vi dữ liệu                                                              |
| -------- | ---------------------------------------------------------------------------- |
| `SELLER` | Chỉ dữ liệu của shop mình. Shop lấy từ người đăng nhập, không nhận `shop_id` |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng                                                      | Thao tác             | Điều kiện                              |
| --------------------------------------------------------- | -------------------- | -------------------------------------- |
| `mst_product`, `mst_product_variant`, `mst_product_image` | SELECT               | `id`, `shop_id`, `deleted_at IS NULL`  |
| `t_order_item`                                            | EXISTS theo biến thể | Qua `public-api` của `ordering`, từ M4 |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-SHOP-001.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
