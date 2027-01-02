# AD-02-API-01: Danh sách sản phẩm

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-02-API-01 |
| Khu vực    | admin        |
| Trạng thái | Đã làm       |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung                                                   |
| ------- | ---------- | ---------------------------------------------------------- |
| v0.1    | 2027-01-01 | Bản đầu tiên                                               |
| v1.0    | 2027-01-01 | Sửa theo code đã làm                                       |
| v1.1    | 2027-01-02 | Chặn `page` quá lớn; `%`, `_` trong từ khóa là chữ thường  |
| v1.2    | 2027-01-02 | Thêm shop, tab, trạng thái ẩn; giá và kho tính từ biến thể |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                                                           |
| ------------------- | -------------------------------------------------------------------------------------------------- |
| Màn hình dùng       | [AD-02](../../screen/admin/AD-02-product-list.md), [AD-06](../../screen/admin/AD-06-flash-sale.md) |
| Module / bảng chính | `catalog` / `mst_product`                                                                          |
| Loại                | Đọc                                                                                                |
| Idempotency         | Không áp dụng                                                                                      |
| Chống ghi đè        | Không áp dụng                                                                                      |

### 3.2 Mô tả

Trả danh sách sản phẩm chưa xóa, có tìm kiếm, lọc theo danh mục, shop, trạng thái ẩn và phân trang.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/admin/products
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

| Tên           | Kiểu    | Bắt buộc | Mặc định      | Quy tắc                                                                                                                                                 |
| ------------- | ------- | -------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `page`        | integer | Không    | 1             | Từ 1 tới 2.147.483.647                                                                                                                                  |
| `per_page`    | integer | Không    | 20            | 1 tới 100                                                                                                                                               |
| `keyword`     | string  | Không    | -             | Tối đa 100; bỏ khoảng trắng hai đầu; `%` và `_` là chữ thường; khớp một phần `name`, không phân biệt hoa thường, **có** phân biệt dấu. Khớp cả tên shop |
| `category_id` | integer | Không    | -             | Từ 1. Gồm cả danh mục con cháu. Không tồn tại thì danh sách rỗng                                                                                        |
| `sort`        | string  | Không    | `-updated_at` | `name`, `price`, `updated_at`, và thêm `-` để giảm dần. Bằng nhau thì theo `id` tăng dần                                                                |
| `tab`         | string  | Không    | `all`         | `all`, `visible` (không bị ẩn), `hidden`                                                                                                                |
| `shop_id`     | integer | Không    | -             | Từ 1                                                                                                                                                    |

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{
  "data": [
    {
      "id": 10,
      "category_id": 2,
      "category_name": "Điện thoại",
      "shop_id": 3,
      "shop_name": "Lite Digital",
      "name": "Điện thoại Lite Mini pin 5000mAh",
      "slug": "dien-thoai-lite-mini-pin-5000mah",
      "image_url": null,
      "price": 3590000,
      "stock": 64,
      "is_hidden": false,
      "lock_version": 0,
      "created_at": "2027-01-01T10:12:02.854Z",
      "updated_at": "2027-01-01T10:12:02.854Z"
    }
  ],
  "meta": { "total": 25, "page": 1, "per_page": 20, "total_pages": 2 }
}
```

### 6.2 Định nghĩa trường

| Trường                               | Cột DB                 | Kiểu            | Cho null | Mô tả                                        |
| ------------------------------------ | ---------------------- | --------------- | -------- | -------------------------------------------- |
| `data[].id`                          | `id`                   | integer         | Không    |                                              |
| `data[].category_id`                 | `category_id`          | integer         | Không    |                                              |
| `data[].category_name`               | `mst_category.name`    | string          | Không    | Lấy bằng JOIN, không gọi riêng cho từng dòng |
| `data[].name`                        | `name`                 | string          | Không    |                                              |
| `data[].slug`                        | `slug`                 | string          | Không    |                                              |
| `data[].price`                       | `min_price`            | integer         | Không    | Đơn vị đồng                                  |
| `data[].stock`                       | Cộng từ biến thể       | integer         | Không    |                                              |
| `data[].lock_version`                | `lock_version`         | integer         | Không    | Phiên bản của sản phẩm, admin không dùng     |
| `data[].created_at`                  | `created_at`           | datetime        | Không    |                                              |
| `data[].updated_at`                  | `updated_at`           | datetime        | Không    |                                              |
| `data[].image_url`                   | Ảnh đầu tiên           | string          | Có       | Luôn `null` tới M3-API-04                    |
| `data[].shop_id`, `data[].shop_name` | `mst_shop`             | integer, string | Không    |                                              |
| `data[].is_hidden`                   | `hidden_at` có giá trị | boolean         | Không    |                                              |
| `data[].sold_count`                  | Tổng số đã bán         | integer         | Không    | **Từ M4**                                    |

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                                  | `field` / `message_key`      | Frontend xử lý     |
| ------ | ------------------- | ---------------------------------------- | ---------------------------- | ------------------ |
| 422    | `VALIDATION_FAILED` | Query sai quy tắc 4.4 hoặc có tham số lạ | Tên tham số / `validation.*` | Hiện khung lỗi tải |

## 7. Validation

Chỉ có kiểm tra query ở 4.4.

## 8. Quy tắc nghiệp vụ

| Mã                                           | Áp dụng thế nào ở API này                                                            |
| -------------------------------------------- | ------------------------------------------------------------------------------------ |
| [PRD-02](../../business-rules/01-catalog.md) | Mỗi sản phẩm có đúng một danh mục, nên luôn có `category_name`                       |
| [PRD-11](../../business-rules/01-catalog.md) | `price` là giá thấp nhất và `stock` là tổng tồn kho, tính trên các biến thể đang bật |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                           | Phạm vi dữ liệu       |
| --------------------------------- | --------------------- |
| Nhân viên có quyền `product.view` | Mọi sản phẩm chưa xóa |

## 10. Xử lý

### 10.1 Các bước

Khi có `category_id`: lấy danh mục đó và mọi con cháu, rồi lọc sản phẩm theo tập này.

### 10.2 Transaction và khóa

Không dùng.

### 10.3 Bảng đọc và ghi

| Bảng           | Thao tác                         | Điều kiện                                      |
| -------------- | -------------------------------- | ---------------------------------------------- |
| `mst_category` | SELECT cây con                   | Chỉ khi có `category_id`, `deleted_at IS NULL` |
| `mst_product`  | SELECT kèm `mst_category`, COUNT | `deleted_at IS NULL` và các bộ lọc             |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Có feature test trong `product.spec.ts` của `shoplite-api`: lọc danh mục cha ra cả sản phẩm của danh mục con, từ khóa, không trùng dòng giữa hai trang.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
