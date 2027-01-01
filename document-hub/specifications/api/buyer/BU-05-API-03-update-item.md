# BU-05-API-03: Đổi số lượng

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | BU-05-API-03 |
| Khu vực    | buyer        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                  |
| ------------------- | ----------------------------------------- |
| Màn hình dùng       | [BU-05](../../screen/buyer/BU-05-cart.md) |
| Module / bảng chính | `ordering` / `t_cart_item`                |
| Loại                | Ghi                                       |
| Idempotency         | Tự nhiên: gửi lại cho cùng kết quả        |
| Chống ghi đè        | Không áp dụng                             |

### 3.2 Mô tả

Đặt số lượng mới cho một dòng, không cộng dồn.

## 4. Endpoint

### 4.1 Endpoint

```http
PUT /api/v1/buyer/cart/items/{id}
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

| Tên  | Kiểu    | Mô tả          |
| ---- | ------- | -------------- |
| `id` | integer | Dòng trong giỏ |

### 4.4 Query parameter

Không áp dụng.

## 5. Request body

### 5.1 Ví dụ

```json
{ "quantity": 3 }
```

### 5.2 Định nghĩa trường

| Trường     | Cột DB     | Kiểu    | Bắt buộc | Cho null | Quy tắc                                                                    |
| ---------- | ---------- | ------- | -------- | -------- | -------------------------------------------------------------------------- |
| `quantity` | `quantity` | integer | Có       | Không    | 1 tới 99. Muốn bỏ món thì dùng [BU-05-API-04](BU-05-API-04-remove-item.md) |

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

| Status | `code`              | Khi nào                                          | `field` / `message_key`                                      | Frontend xử lý               |
| ------ | ------------------- | ------------------------------------------------ | ------------------------------------------------------------ | ---------------------------- |
| 400    | `BAD_REQUEST`       | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                                                            | Thông báo lỗi chung          |
| 400    | `BAD_REQUEST`       | JSON hỏng                                        | -                                                            | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`         | Không tồn tại, hoặc ngoài phạm vi ở mục 9        | -                                                            | Thông báo, tải lại danh sách |
| 422    | `VALIDATION_FAILED` | Sai quy tắc 5.2 hoặc có trường lạ                | Tên trường / `validation.*`                                  | Lỗi dưới ô                   |
| 409    | `OUT_OF_STOCK`      | Tổng số lượng vượt tồn kho                       | `quantity` / `business.not_enough_stock`, `params.available` | Báo còn bao nhiêu            |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

| Mã                                             | Áp dụng thế nào ở API này |
| ---------------------------------------------- | ------------------------- |
| [CART-03](../../business-rules/04-ordering.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò | Phạm vi dữ liệu      |
| ------- | -------------------- |
| `BUYER` | Chỉ dữ liệu của mình |

## 10. Xử lý

### 10.1 Các bước

Giảm số lượng luôn được phép, kể cả khi vẫn lớn hơn tồn kho; chỉ tăng mới kiểm tra kho.

### 10.2 Transaction và khóa

Một câu UPDATE.

### 10.3 Bảng đọc và ghi

| Bảng          | Thao tác | Điều kiện               |
| ------------- | -------- | ----------------------- |
| `t_cart_item` | UPDATE   | `id`, giỏ của người gọi |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Chưa có test case riêng.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
