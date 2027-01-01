# SE-06-API-01: Chi tiết đơn của shop

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | SE-06-API-01 |
| Khu vực    | seller       |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                           |
| ------------------- | -------------------------------------------------- |
| Màn hình dùng       | [SE-06](../../screen/seller/SE-06-order-detail.md) |
| Module / bảng chính | `ordering` / `t_order`                             |
| Loại                | Đọc                                                |
| Idempotency         | Không áp dụng                                      |
| Chống ghi đè        | Không áp dụng                                      |

### 3.2 Mô tả

Trả một đơn của shop, kèm người nhận, sản phẩm và lịch sử.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/seller/orders/{id}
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
    "id": 1000,
    "code": "SL2701011000",
    "status": "PENDING_CONFIRMATION",
    "payment_method": "COD",
    "buyer_name": "Người mua mẫu 1",
    "recipient_name": "Người mua mẫu 1",
    "phone": "0900000000",
    "address": "12 Đường Mẫu, Phường 1, Quận 3, TP. Hồ Chí Minh",
    "note": "Gọi trước khi giao.",
    "items": [
      {
        "id": 1,
        "product_id": 31,
        "variant_id": 310,
        "product_name": "Áo thun cotton cổ tròn",
        "variant_name": "S",
        "image_url": null,
        "unit_price": 89000,
        "quantity": 1
      }
    ],
    "total": 89000,
    "cancel_reason": null,
    "available_actions": ["confirm", "cancel"],
    "history": [
      {
        "id": 1,
        "to_status": "PENDING_CONFIRMATION",
        "actor": "BUYER",
        "reason": null,
        "created_at": "2027-01-01T10:12:02.854Z"
      }
    ],
    "created_at": "2027-01-01T10:12:02.854Z"
  }
}
```

### 6.2 Định nghĩa trường

| Trường                                                    | Cột DB                   | Kiểu   | Cho null           | Mô tả                                                                                       |
| --------------------------------------------------------- | ------------------------ | ------ | ------------------ | ------------------------------------------------------------------------------------------- |
| `data.code`                                               | `code`                   | string | Không              | `SL` + ngày đặt `YYMMDD` + `id`. Duy nhất                                                   |
| `data.status`, `payment_method`, `total`, `cancel_reason` | Cùng tên                 | -      | `cancel_reason` có |                                                                                             |
| `data.buyer_name`                                         | `mst_user.full_name`     | string | Không              |                                                                                             |
| `data.recipient_name`, `phone`, `address`, `note`         | `t_checkout`             | string | Không              | `note` trống là chuỗi rỗng                                                                  |
| `data.items[]`                                            | `t_order_item`           | array  | Không              | Tên và giá là bản chép lúc mua (ORD-08)                                                     |
| `data.available_actions`                                  | Tính ở server            | array  | Không              | Việc **người đang gọi** làm được lúc này. Giao diện không tự suy ra từ `status`             |
| `data.history[]`                                          | `t_order_status_history` | array  | Không              | Cũ nhất trước. `actor` là `BUYER`, `SELLER`, `ADMIN`, `SYSTEM`; không lộ tên người thao tác |

### 6.3 Mã lỗi

| Status | `code`        | Khi nào                                          | `field` / `message_key` | Frontend xử lý               |
| ------ | ------------- | ------------------------------------------------ | ----------------------- | ---------------------------- |
| 400    | `BAD_REQUEST` | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                       | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`   | Không tồn tại, hoặc ngoài phạm vi ở mục 9        | -                       | Thông báo, tải lại danh sách |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                           | Áp dụng thế nào ở API này                |
| -------------------------------------------------------------------------------------------- | ---------------------------------------- |
| [ORD-08](../../business-rules/04-ordering.md), [ORD-12](../../business-rules/04-ordering.md) | Hiện bản chép lúc mua và toàn bộ lịch sử |
| [SHOP-06](../../business-rules/03-shop.md)                                                   | Đơn của shop khác trả 404                |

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

| Bảng                                                              | Thao tác | Điều kiện       |
| ----------------------------------------------------------------- | -------- | --------------- |
| `t_order`, `t_checkout`, `t_order_item`, `t_order_status_history` | SELECT   | `id`, `shop_id` |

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

| #   | Câu hỏi                                                                  | Giả định đang dùng                           |
| --- | ------------------------------------------------------------------------ | -------------------------------------------- |
| 1   | Shop có thấy điện thoại người mua khi đơn đã giao hoặc hủy từ lâu không? | Có. Nên che bớt số sau 30 ngày nếu chạy thật |
| 2   | Cột `note` chưa có trong thiết kế `t_checkout`                           | Thêm ở migration M4, tối đa 200 ký tự        |
