# BU-01-API-02: Tìm sản phẩm

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | BU-01-API-02 |
| Khu vực    | buyer        |
| Trạng thái | Đã làm       |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung                                                          |
| ------- | ---------- | ----------------------------------------------------------------- |
| v0.1    | 2027-01-01 | Bản đầu tiên                                                      |
| v1.0    | 2027-01-01 | Sửa theo code đã làm                                              |
| v1.1    | 2027-01-02 | Chặn `page` quá lớn; `%`, `_` trong từ khóa là chữ thường         |
| v1.2    | 2027-01-02 | Chỉ hiện hàng đang bán, thêm `shop_location`, giá lấy từ biến thể |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                                                                                                                                               |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Màn hình dùng       | [BU-01](../../screen/buyer/BU-01-home.md), [BU-04](../../screen/buyer/BU-04-product-detail.md), [BU-13](../../screen/buyer/BU-13-search.md), [BU-14](../../screen/buyer/BU-14-shop.md) |
| Module / bảng chính | `catalog` / `mst_product`                                                                                                                                                              |
| Loại                | Đọc                                                                                                                                                                                    |
| Idempotency         | Không áp dụng                                                                                                                                                                          |
| Chống ghi đè        | Không áp dụng                                                                                                                                                                          |

### 3.2 Mô tả

Trả các sản phẩm đang bán, có tìm kiếm, lọc theo danh mục, sắp xếp và phân trang. Bộ lọc được thêm dần theo milestone.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/buyer/products
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

| Tên                      | Kiểu    | Bắt buộc | Mặc định | Quy tắc                                                                                                                               |
| ------------------------ | ------- | -------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `page`                   | integer | Không    | 1        | Từ 1 tới 2.147.483.647. Quá trang cuối thì `data` rỗng                                                                                |
| `per_page`               | integer | Không    | 20       | 1 tới 100                                                                                                                             |
| `keyword`                | string  | Không    | -        | Tối đa 100; bỏ khoảng trắng hai đầu; `%` và `_` là chữ thường; khớp một phần `name`, không phân biệt hoa thường, **có** phân biệt dấu |
| `category_id`            | integer | Không    | -        | Từ 1. Gồm cả danh mục con cháu. Không tồn tại thì danh sách rỗng                                                                      |
| `sort`                   | string  | Không    | `newest` | `newest`, `price`, `-price`. Bằng nhau: `newest` theo `id` giảm dần, giá theo `id` tăng dần. **Từ M4** thêm `popular`, `best_selling` |
| `shop_id`                | integer | Không    | -        | **Từ M3, nếu duyệt màn BU-14.** Chỉ sản phẩm của shop này                                                                             |
| `min_price`, `max_price` | integer | Không    | -        | **Từ M3-API-05.** Từ 0, tính cả hai đầu. `min_price` lớn hơn `max_price` thì danh sách rỗng                                           |
| `min_rating`             | integer | Không    | -        | **Từ M6.** 1 tới 5                                                                                                                    |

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
      "name": "Điện thoại Lite Mini pin 5000mAh",
      "slug": "dien-thoai-lite-mini-pin-5000mah",
      "image_url": null,
      "price": 3590000
    }
  ],
  "meta": { "total": 25, "page": 1, "per_page": 20, "total_pages": 2 }
}
```

### 6.2 Định nghĩa trường

| Trường                 | Cột DB          | Kiểu    | Cho null | Mô tả                                                  |
| ---------------------- | --------------- | ------- | -------- | ------------------------------------------------------ |
| `data[].id`            | `id`            | integer | Không    |                                                        |
| `data[].category_id`   | `category_id`   | integer | Không    |                                                        |
| `data[].name`          | `name`          | string  | Không    |                                                        |
| `data[].slug`          | `slug`          | string  | Không    |                                                        |
| `data[].image_url`     | Ảnh đầu tiên    | string  | Có       | Luôn `null` tới M3-API-04                              |
| `data[].price`         | `price`         | integer | Không    | Đơn vị đồng. Giá thấp nhất trong các biến thể đang bật |
| `data[].shop_location` | `mst_shop`      | string  | Không    | Nơi gửi hàng của shop                                  |
| `data[].sold_count`    | Tổng số đã bán  | integer | Không    | **Từ M4**                                              |
| `data[].rating`        | Điểm trung bình | number  | Có       | **Từ M6.** `null` khi chưa có đánh giá                 |

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                                                  | `field` / `message_key`      | Frontend xử lý     |
| ------ | ------------------- | -------------------------------------------------------- | ---------------------------- | ------------------ |
| 422    | `VALIDATION_FAILED` | Query sai quy tắc 4.4, hoặc gửi bộ lọc của milestone sau | Tên tham số / `validation.*` | Hiện khung lỗi tải |

## 7. Validation

Chỉ có kiểm tra query ở 4.4.

## 8. Quy tắc nghiệp vụ

| Mã                                           | Áp dụng thế nào ở API này                                     |
| -------------------------------------------- | ------------------------------------------------------------- |
| [PRD-14](../../business-rules/01-catalog.md) | Chỉ `PUBLISHED`, không bị ẩn, của shop `ACTIVE`               |
| [PRD-18](../../business-rules/01-catalog.md) | M1 làm từ khóa, danh mục, sắp xếp; khoảng giá làm ở M3-API-05 |
| [PRD-19](../../business-rules/01-catalog.md) | Áp dụng đầy đủ                                                |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò | Phạm vi dữ liệu                                                                     |
| ------- | ----------------------------------------------------------------------------------- |
| Khách   | Sản phẩm chưa xóa. Chỉ sản phẩm đang đăng bán, không bị ẩn, của shop đang hoạt động |

## 10. Xử lý

### 10.1 Các bước

Khi có `category_id`: lấy danh mục đó và mọi con cháu, rồi lọc sản phẩm theo tập này.

### 10.2 Transaction và khóa

Không dùng.

### 10.3 Bảng đọc và ghi

| Bảng           | Thao tác       | Điều kiện                                      |
| -------------- | -------------- | ---------------------------------------------- |
| `mst_category` | SELECT cây con | Chỉ khi có `category_id`, `deleted_at IS NULL` |
| `mst_product`  | SELECT, COUNT  | `deleted_at IS NULL` và các bộ lọc             |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-SHOP-006. Có feature test trong `product.spec.ts` của `shoplite-api`: không trả `lock_version`, `stock`; không trùng dòng khi giá bằng nhau; từ chối bộ lọc chưa có.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                                                                 | Giả định đang dùng                                                      |
| --- | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 1   | Giao diện hiện giá gốc và phần trăm giảm, nhưng chưa quy tắc nào nói giá gốc lấy từ đâu | Không trả `original_price`, giao diện không hiện nhãn giảm giá          |
| 2   | "Phổ biến" tính thế nào? PRD-18 chỉ có mới nhất và giá                                  | Từ M4, xếp theo số đã bán trong 30 ngày. Trước đó không có lựa chọn này |
| 3   | Sản phẩm hết hàng có hiện không?                                                        | Vẫn hiện                                                                |
