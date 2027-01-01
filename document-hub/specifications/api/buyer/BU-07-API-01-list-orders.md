# BU-07-API-01: Đơn của tôi

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | BU-07-API-01 |
| Khu vực    | buyer        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                        |
| ------------------- | ----------------------------------------------- |
| Màn hình dùng       | [BU-07](../../screen/buyer/BU-07-order-list.md) |
| Module / bảng chính | `ordering` / `t_order`                          |
| Loại                | Đọc                                             |
| Idempotency         | Không áp dụng                                   |
| Chống ghi đè        | Không áp dụng                                   |

### 3.2 Mô tả

Trả đơn của người mua, mới nhất trước.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/buyer/orders
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

| Tên        | Kiểu    | Bắt buộc | Mặc định | Quy tắc                                                                                                          |
| ---------- | ------- | -------- | -------- | ---------------------------------------------------------------------------------------------------------------- |
| `page`     | integer | Không    | 1        | Từ 1                                                                                                             |
| `per_page` | integer | Không    | 20       | 1 tới 100                                                                                                        |
| `status`   | string  | Không    | -        | Một trong 6 trạng thái                                                                                           |
| `keyword`  | string  | Không    | -        | Tối đa 100; bỏ khoảng trắng hai đầu; không phân biệt hoa thường. Khớp mã đơn, tên shop hoặc tên sản phẩm lúc mua |

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{
  "data": [
    {
      "id": 1000,
      "checkout_id": 501,
      "code": "SL2701011000",
      "status": "SHIPPING",
      "shop_id": 3,
      "shop_name": "Tiệm Nhà Mây",
      "items": [
        {
          "id": 1,
          "product_id": 31,
          "product_name": "Áo thun cotton cổ tròn",
          "variant_name": "S",
          "image_url": null,
          "unit_price": 89000,
          "quantity": 1
        }
      ],
      "total": 89000,
      "available_actions": ["receive"],
      "created_at": "2027-01-01T10:12:02.854Z"
    }
  ],
  "meta": { "total": 25, "page": 1, "per_page": 20, "total_pages": 2 }
}
```

### 6.2 Định nghĩa trường

| Trường                     | Cột DB         | Kiểu    | Cho null | Mô tả                                                               |
| -------------------------- | -------------- | ------- | -------- | ------------------------------------------------------------------- |
| `data[].checkout_id`       | `checkout_id`  | integer | Không    | Đơn cùng checkout thì trả tiền và hủy lúc chờ thanh toán cùng nhau  |
| `data[].items[]`           | `t_order_item` | array   | Không    | Đủ mọi món                                                          |
| `data[].available_actions` | Tính ở server  | array   | Không    | `cancel`, `receive`; từ M5 `pay`, `cancel_checkout`; từ M6 `review` |

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                                  | `field` / `message_key`      | Frontend xử lý     |
| ------ | ------------------- | ---------------------------------------- | ---------------------------- | ------------------ |
| 422    | `VALIDATION_FAILED` | Query sai quy tắc 4.4 hoặc có tham số lạ | Tên tham số / `validation.*` | Hiện khung lỗi tải |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                            | Áp dụng thế nào ở API này |
| --------------------------------------------- | ------------------------- |
| [ORD-08](../../business-rules/04-ordering.md) | Hiện tên và giá lúc mua   |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò | Phạm vi dữ liệu      |
| ------- | -------------------- |
| `BUYER` | Chỉ dữ liệu của mình |

## 10. Xử lý

### 10.1 Các bước

Index: (`buyer_id`, `created_at DESC`, `id DESC`). Cột `buyer_id` chép từ checkout sang đơn để lọc không cần JOIN.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng                       | Thao tác      | Điều kiện            |
| -------------------------- | ------------- | -------------------- |
| `t_order`                  | SELECT, COUNT | `buyer_id` và bộ lọc |
| `t_order_item`, `mst_shop` | SELECT        | Các đơn trong trang  |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-ORD-010.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
