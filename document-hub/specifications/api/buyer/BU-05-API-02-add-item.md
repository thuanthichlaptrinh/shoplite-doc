# BU-05-API-02: Thêm vào giỏ

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | BU-05-API-02 |
| Khu vực    | buyer        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                                |
| ------------------- | ----------------------------------------------------------------------- |
| Màn hình dùng       | [BU-04](../../screen/buyer/BU-04-product-detail.md)                     |
| Module / bảng chính | `ordering` / `t_cart_item`                                              |
| Loại                | Ghi                                                                     |
| Idempotency         | Không có. Bấm hai lần thì cộng hai lần; giao diện khóa nút khi đang gửi |
| Chống ghi đè        | Không áp dụng                                                           |

### 3.2 Mô tả

Thêm một biến thể vào giỏ. Đã có thì cộng dồn. Trả cả giỏ để cập nhật số trên biểu tượng mà không cần gọi thêm.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/buyer/cart/items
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
{ "variant_id": 310, "quantity": 2 }
```

### 5.2 Định nghĩa trường

| Trường       | Cột DB       | Kiểu    | Bắt buộc | Cho null | Quy tắc  |
| ------------ | ------------ | ------- | -------- | -------- | -------- |
| `variant_id` | `variant_id` | integer | Có       | Không    | Từ 1     |
| `quantity`   | `quantity`   | integer | Có       | Không    | 1 tới 99 |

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
    "item_count": 2,
    "shops": [
      {
        "id": 3,
        "name": "Tiệm Nhà Mây",
        "items": [
          {
            "id": 51,
            "product_id": 31,
            "variant_id": 310,
            "product_name": "Áo thun cotton cổ tròn",
            "variant_name": "S",
            "image_url": null,
            "price": 89000,
            "quantity": 2,
            "stock": 120,
            "is_available": true,
            "unavailable_reason": null
          }
        ]
      }
    ]
  }
}
```

### 6.2 Định nghĩa trường

| Trường                       | Cột DB                | Kiểu    | Cho null | Mô tả                                                          |
| ---------------------------- | --------------------- | ------- | -------- | -------------------------------------------------------------- |
| `data.item_count`            | Đếm dòng              | integer | Không    | Số dòng, không phải tổng số lượng. Hiện trên biểu tượng giỏ    |
| `data.shops[]`               | `mst_shop`            | array   | Không    | Shop có món thêm gần nhất đứng trước                           |
| `items[].id`                 | `t_cart_item.id`      | integer | Không    | Dùng khi sửa, xóa, đặt hàng                                    |
| `items[].price`, `stock`     | `mst_product_variant` | integer | Không    | Giá trị hiện tại, không lưu trong giỏ                          |
| `items[].is_available`       | Tính                  | boolean | Không    | `false` thì không chọn mua được                                |
| `items[].unavailable_reason` | Tính                  | string  | Có       | `NOT_FOR_SALE`, `OUT_OF_STOCK`, `NOT_ENOUGH_STOCK`, `OWN_SHOP` |

### 6.3 Mã lỗi

| Status | `code`                   | Khi nào                                               | `field` / `message_key`                                      | Frontend xử lý                    |
| ------ | ------------------------ | ----------------------------------------------------- | ------------------------------------------------------------ | --------------------------------- |
| 400    | `BAD_REQUEST`            | JSON hỏng                                             | -                                                            | Thông báo lỗi chung               |
| 422    | `VALIDATION_FAILED`      | Sai quy tắc 5.2 hoặc có trường lạ                     | Tên trường / `validation.*`                                  | Lỗi dưới ô                        |
| 404    | `NOT_FOUND`              | Biến thể không tồn tại hoặc người mua không thấy được | -                                                            | Thông báo, tải lại trang sản phẩm |
| 409    | `OUT_OF_STOCK`           | Tổng số lượng vượt tồn kho                            | `quantity` / `business.not_enough_stock`, `params.available` | Báo còn bao nhiêu                 |
| 422    | `BUSINESS_RULE_CONFLICT` | Tổng số lượng của dòng quá 99                         | `quantity` / `business.cart_quantity_limit`                  | Báo đã tới giới hạn               |
| 422    | `BUSINESS_RULE_CONFLICT` | Hàng của chính shop mình                              | `variant_id` / `business.own_product`                        | Thông báo nổi                     |
| 422    | `BUSINESS_RULE_CONFLICT` | Giỏ đã có 100 dòng                                    | `variant_id` / `business.cart_full`                          | Thông báo nổi                     |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

| Mã                                                       | Áp dụng thế nào ở API này                |
| -------------------------------------------------------- | ---------------------------------------- |
| [CART-01 → CART-03](../../business-rules/04-ordering.md) | So tồn kho với **tổng** sau khi cộng dồn |
| [ORD-13](../../business-rules/04-ordering.md)            | Chặn ngay từ lúc thêm                    |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò | Phạm vi dữ liệu      |
| ------- | -------------------- |
| `BUYER` | Chỉ dữ liệu của mình |

## 10. Xử lý

### 10.1 Các bước

Cộng dồn bằng một câu `INSERT … ON CONFLICT (cart_id, variant_id) DO UPDATE SET quantity = t_cart_item.quantity + EXCLUDED.quantity`, rồi kiểm tra giới hạn trên kết quả và rollback nếu vượt. Đọc số cũ rồi ghi số mới sẽ mất một lần thêm khi hai tab cùng bấm.

### 10.2 Transaction và khóa

Một transaction. Không khóa tồn kho: giỏ không giữ hàng, việc kiểm tra thật nằm ở lúc đặt.

### 10.3 Bảng đọc và ghi

| Bảng          | Thao tác                        | Điều kiện                            |
| ------------- | ------------------------------- | ------------------------------------ |
| `t_cart`      | INSERT … ON CONFLICT DO NOTHING | `user_id`, tạo khi thêm món đầu tiên |
| `t_cart_item` | INSERT hoặc cộng dồn            | (`cart_id`, `variant_id`)            |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Cần thử: hai request cùng thêm 1 món ra số lượng 2.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                               | Giả định đang dùng                                                                       |
| --- | ------------------------------------- | ---------------------------------------------------------------------------------------- |
| 1   | Khách chưa đăng nhập bấm thêm vào giỏ | Chuyển sang đăng nhập, xong quay lại và tự thêm. Giỏ trong trình duyệt của bản mẫu bị bỏ |
