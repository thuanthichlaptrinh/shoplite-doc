# BU-12-API-01: Đợt flash sale

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | BU-12-API-01 |
| Khu vực    | buyer        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                                                   |
| ------------------- | ------------------------------------------------------------------------------------------ |
| Màn hình dùng       | [BU-12](../../screen/buyer/BU-12-flash-sale.md), [BU-01](../../screen/buyer/BU-01-home.md) |
| Module / bảng chính | `t_flash_sale`, `t_flash_sale_item`, module chưa chốt                                      |
| Loại                | Đọc                                                                                        |
| Idempotency         | Không áp dụng                                                                              |
| Chống ghi đè        | Không áp dụng                                                                              |

### 3.2 Mô tả

Trả đợt đang chạy; không có thì trả đợt sắp tới gần nhất; không có nữa thì `data` là `null`.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/buyer/flash-sales/current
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
    "id": 8,
    "name": "Giờ vàng 20h",
    "status": "RUNNING",
    "starts_at": "2027-01-01T13:00:00.000Z",
    "ends_at": "2027-01-01T15:00:00.000Z",
    "server_time": "2027-01-01T13:20:00.000Z",
    "items": [
      {
        "product_id": 31,
        "variant_id": 310,
        "product_name": "Áo thun cotton cổ tròn",
        "variant_name": "S",
        "image_url": null,
        "sale_price": 59000,
        "price": 89000,
        "quantity": 100,
        "sold": 64
      }
    ]
  }
}
```

### 6.2 Định nghĩa trường

| Trường                                   | Cột DB                | Kiểu     | Cho null | Mô tả                                        |
| ---------------------------------------- | --------------------- | -------- | -------- | -------------------------------------------- |
| `data.status`                            | Tính theo giờ server  | string   | Không    | `UPCOMING`, `RUNNING`                        |
| `data.server_time`                       | -                     | datetime | Không    | Giao diện đếm ngược theo độ lệch với giờ này |
| `items[].sale_price`, `quantity`, `sold` | `t_flash_sale_item`   | integer  | Không    |                                              |
| `items[].price`                          | `mst_product_variant` | integer  | Không    | Giá thường, để gạch ngang                    |

### 6.3 Mã lỗi

| Status                     | `code` | Khi nào | `field` / `message_key` | Frontend xử lý |
| -------------------------- | ------ | ------- | ----------------------- | -------------- |
| Chỉ có 401, 403, 500 chung | -      | -       | -                       | -              |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                                                                             | Áp dụng thế nào ở API này           |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| [FS-01](../../business-rules/07-flash-sale.md), [FS-04](../../business-rules/07-flash-sale.md), [FS-05](../../business-rules/07-flash-sale.md) | Áp dụng đầy đủ                      |
| [PRD-14](../../business-rules/01-catalog.md)                                                                                                   | Món bị ẩn hoặc ngừng bán không hiện |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò | Phạm vi dữ liệu |
| ------- | --------------- |
| Khách   | Đợt chưa bị hủy |

## 10. Xử lý

### 10.1 Các bước

**Mua hàng flash sale** đi qua [BU-06-API-01](BU-06-API-01-place-order.md) như bình thường, với ba bước thêm trong cùng transaction:

1. Món đang trong đợt thì tính theo `sale_price`.
2. Trừ suất: `UPDATE t_flash_sale_item SET sold = sold + 1 WHERE id = ? AND sold < quantity`. 0 dòng thì trả 409 `FLASH_SALE_SOLD_OUT`.
3. Thêm dòng `t_flash_sale_purchase`, unique (`flash_sale_item_id`, `user_id`). Trùng thì trả 422 `business.flash_sale_limit`.

Hủy đơn thì trả lại cả suất và lượt mua. Kho thường vẫn bị trừ như mọi đơn.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng                                             | Thao tác | Điều kiện                                           |
| ------------------------------------------------ | -------- | --------------------------------------------------- |
| `t_flash_sale`, `t_flash_sale_item`              | SELECT   | `ends_at > now()`, `cancelled_at IS NULL`, sớm nhất |
| `mst_product`, `mst_product_variant`, `mst_shop` | SELECT   | Qua `public-api`                                    |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Cache 2 giây trong bộ nhớ tiến trình: lúc mở bán, hàng nghìn người tải lại chỉ tạo một truy vấn. Số `sold` trễ tối đa 2 giây; lúc đặt vẫn kiểm tra số thật.

## 13. Ghi chú test

Load test: 500 người mua cùng lúc, 100 suất, bán đúng 100. Đo bản dùng thẳng PostgreSQL trước khi nghĩ tới Redis.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                                          | Giả định đang dùng                                                                          |
| --- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 1   | FS-02 "tối đa 1 món": người mua để số lượng 2 trong giỏ thì sao? | 422 `business.flash_sale_limit`, không tự tách thành một món giá sale và một món giá thường |
