# BU-05-API-01: Xem giỏ hàng

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | BU-05-API-01 |
| Khu vực    | buyer        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                                                                  |
| ------------------- | --------------------------------------------------------------------------------------------------------- |
| Màn hình dùng       | [BU-05](../../screen/buyer/BU-05-cart.md), [BU-06](../../screen/buyer/BU-06-checkout.md), thanh đầu trang |
| Module / bảng chính | `ordering` / `t_cart_item`                                                                                |
| Loại                | Đọc                                                                                                       |
| Idempotency         | Không áp dụng                                                                                             |
| Chống ghi đè        | Không áp dụng                                                                                             |

### 3.2 Mô tả

Trả cả giỏ, nhóm theo shop, kèm giá và tồn kho **hiện tại**. Món không mua được vẫn trả, có ghi lý do. Người chưa có giỏ nhận giỏ rỗng.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/buyer/cart
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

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

| Status                     | `code` | Khi nào | `field` / `message_key` | Frontend xử lý |
| -------------------------- | ------ | ------- | ----------------------- | -------------- |
| Chỉ có 401, 403, 500 chung | -      | -       | -                       | -              |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                                                                             | Áp dụng thế nào ở API này              |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| [CART-01](../../business-rules/04-ordering.md), [CART-04](../../business-rules/04-ordering.md), [CART-05](../../business-rules/04-ordering.md) | Áp dụng đầy đủ                         |
| [ORD-13](../../business-rules/04-ordering.md)                                                                                                  | Hàng của shop mình có lý do `OWN_SHOP` |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò | Phạm vi dữ liệu      |
| ------- | -------------------- |
| `BUYER` | Chỉ dữ liệu của mình |

## 10. Xử lý

### 10.1 Các bước

Module `ordering` chỉ đọc `variant_id` và số lượng. Giá, tên, kho, trạng thái bán lấy qua `public-api` của `catalog`, **một lần gọi cho mọi biến thể**.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng                                             | Thao tác | Điều kiện                                            |
| ------------------------------------------------ | -------- | ---------------------------------------------------- |
| `t_cart_item`                                    | SELECT   | Giỏ của người gọi, mới thêm trước                    |
| `mst_product_variant`, `mst_product`, `mst_shop` | SELECT   | `id IN (…)`, qua `public-api`, gồm cả món đã xóa mềm |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Cần thử: đổi giá sản phẩm thì giỏ hiện giá mới; sản phẩm ngừng bán hiện `NOT_FOR_SALE`.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
