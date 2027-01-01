# BU-06-API-01: Đặt hàng

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | BU-06-API-01 |
| Khu vực    | buyer        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                      |
| ------------------- | --------------------------------------------- |
| Màn hình dùng       | [BU-06](../../screen/buyer/BU-06-checkout.md) |
| Module / bảng chính | `ordering` / `t_checkout`, `t_order`          |
| Loại                | Ghi                                           |
| Idempotency         | `Idempotency-Key` bắt buộc, xem 10.5          |
| Chống ghi đè        | Khóa dòng biến thể, xem 10.2                  |

### 3.2 Mô tả

Biến các món đã chọn trong giỏ thành 1 checkout và mỗi shop một đơn. Mọi bước ghi nằm trong một transaction: hoặc có tất cả, hoặc không có gì.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/buyer/checkouts
```

### 4.2 Header

`Idempotency-Key`: UUID, bắt buộc. Tạo **một lần khi mở màn đặt hàng**, giữ nguyên khi bấm lại hoặc mất mạng, chỉ đổi khi nội dung đổi.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

Không áp dụng.

## 5. Request body

### 5.1 Ví dụ

```json
{
  "item_ids": [51, 52],
  "expected_total": 488000,
  "payment_method": "COD",
  "recipient_name": "Nguyễn Văn Mẫu",
  "phone": "0900000000",
  "address": "12 Đường Mẫu, Phường 1, Quận 3, TP. Hồ Chí Minh",
  "note": ""
}
```

### 5.2 Định nghĩa trường

| Trường           | Cột DB            | Kiểu    | Bắt buộc | Cho null | Quy tắc                                                           |
| ---------------- | ----------------- | ------- | -------- | -------- | ----------------------------------------------------------------- |
| `item_ids`       | `t_cart_item.id`  | array   | Có       | Không    | 1 tới 100 số, không trùng                                         |
| `expected_total` | -                 | integer | Có       | Không    | Tổng tiền người mua đang nhìn thấy. Chỉ để so, không dùng để tính |
| `payment_method` | `payment_method`  | string  | Có       | Không    | `COD`. **Từ M5** thêm `ONLINE`                                    |
| `recipient_name` | `recipient_name`  | string  | Có       | Không    | Tối đa 100                                                        |
| `phone`          | `phone`           | string  | Có       | Không    | `^0\d{9}$`, sau khi bỏ khoảng trắng                               |
| `address`        | `address`         | string  | Có       | Không    | 10 tới 255 ký tự                                                  |
| `note`           | `note`            | string  | Có       | Không    | Tối đa 200. Chép cho mọi shop                                     |
| `voucher_ids`    | `t_voucher_usage` | array   | Không    | Không    | **Từ M6.** Mỗi shop tối đa một voucher                            |

### 5.3 Enum

| Trường           | Giá trị  | Ý nghĩa                                                      |
| ---------------- | -------- | ------------------------------------------------------------ |
| `payment_method` | `COD`    | Trả tiền khi nhận hàng. Đơn vào thẳng `PENDING_CONFIRMATION` |
| `payment_method` | `ONLINE` | Đơn vào `PENDING_PAYMENT`, giữ hàng 15 phút                  |

### 5.4 Upload file

Không áp dụng.

## 6. Response

### 6.1 Thành công

`201`

```json
{
  "data": {
    "id": 501,
    "status": "PLACED",
    "payment_method": "COD",
    "total": 488000,
    "expires_at": null,
    "orders": [
      {
        "id": 1000,
        "code": "SL2701011000",
        "shop_name": "Tiệm Nhà Mây",
        "status": "PENDING_CONFIRMATION",
        "total": 89000
      },
      {
        "id": 1001,
        "code": "SL2701011001",
        "shop_name": "Góc Phố Store",
        "status": "PENDING_CONFIRMATION",
        "total": 399000
      }
    ]
  }
}
```

### 6.2 Định nghĩa trường

| Trường            | Cột DB          | Kiểu     | Cho null | Mô tả                                              |
| ----------------- | --------------- | -------- | -------- | -------------------------------------------------- |
| `data.id`         | `t_checkout.id` | integer  | Không    |                                                    |
| `data.status`     | `status`        | string   | Không    | `PLACED` với COD, `PENDING_PAYMENT` với trả online |
| `data.total`      | `total`         | integer  | Không    | Bằng tổng các đơn. Phí vận chuyển là 0             |
| `data.expires_at` | `expires_at`    | datetime | Có       | Hạn trả tiền, `null` với COD                       |
| `data.orders[]`   | `t_order`       | array    | Không    | Mỗi shop một đơn                                   |

### 6.3 Mã lỗi

| Status | `code`                     | Khi nào                                                     | `field` / `message_key`                                        | Frontend xử lý                             |
| ------ | -------------------------- | ----------------------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------ |
| 400    | `IDEMPOTENCY_KEY_REQUIRED` | Thiếu header hoặc không phải UUID                           | -                                                              | Lỗi lập trình, không xảy ra với người dùng |
| 400    | `BAD_REQUEST`              | JSON hỏng                                                   | -                                                              | Thông báo lỗi chung                        |
| 409    | `IDEMPOTENCY_KEY_REUSED`   | Cùng key nhưng khác nội dung                                | -                                                              | Tạo key mới rồi hỏi người dùng đặt lại     |
| 409    | `PRICE_CHANGED`            | Tổng server tính khác `expected_total`                      | `expected_total` / `business.price_changed`, `params.total`    | Tải lại giỏ, báo giá đã đổi, chờ bấm lại   |
| 409    | `OUT_OF_STOCK`             | Một hay nhiều món không đủ hoặc không còn bán               | `item_ids.0` / `business.not_enough_stock`, `params.available` | Đánh dấu **mọi** món bị thiếu              |
| 422    | `BUSINESS_RULE_CONFLICT`   | Có hàng của chính shop mình                                 | `item_ids.0` / `business.own_product`                          | Thông báo nổi                              |
| 422    | `VALIDATION_FAILED`        | Sai quy tắc 5.2; dòng giỏ không tồn tại hoặc của người khác | Tên trường / `validation.*`                                    | Lỗi dưới ô, hoặc tải lại giỏ               |
| 503    | `BUSY`                     | Chờ khóa quá 3 giây                                         | Header `Retry-After`                                           | Tự thử lại với **cùng key**, tối đa 3 lần  |

## 7. Validation

| Bước | Kiểm tra                                                 | Lỗi trả về                                        |
| ---- | -------------------------------------------------------- | ------------------------------------------------- |
| 1    | Header và quy tắc từng trường                            | 400, 422                                          |
| 2    | Key đã dùng chưa                                         | Trả kết quả cũ, hoặc 409 `IDEMPOTENCY_KEY_REUSED` |
| 3    | Dòng giỏ đều của người gọi                               | 422                                               |
| 4    | Không có hàng của shop mình                              | 422 `own_product`                                 |
| 5    | Còn bán và đủ hàng, kiểm tra **hết mọi món** rồi mới báo | 409 `OUT_OF_STOCK`                                |
| 6    | Tổng khớp `expected_total`                               | 409 `PRICE_CHANGED`                               |

## 8. Quy tắc nghiệp vụ

| Mã                                                                                                    | Áp dụng thế nào ở API này                                         |
| ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| [ORD-01 → ORD-09](../../business-rules/04-ordering.md), [ORD-13](../../business-rules/04-ordering.md) | Áp dụng đầy đủ                                                    |
| [CART-05](../../business-rules/04-ordering.md)                                                        | Kiểm tra lại từ đầu, không tin việc giao diện đã chặn             |
| [PRD-14](../../business-rules/01-catalog.md), [SHOP-05](../../business-rules/03-shop.md)              | Cùng điều kiện "người mua thấy được" với lúc xem                  |
| [FS-01 → FS-03](../../business-rules/07-flash-sale.md)                                                | **Từ M7**, xem [BU-12-API-01](BU-12-API-01-current-flash-sale.md) |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò | Phạm vi dữ liệu      |
| ------- | -------------------- |
| `BUYER` | Chỉ dữ liệu của mình |

## 10. Xử lý

### 10.1 Các bước

1. Băm nội dung request. Thêm dòng `t_checkout` với (`user_id`, `idempotency_key`) **trước tiên**, để request trùng bị chặn ngay ở đây.
2. Đọc các dòng giỏ.
3. Khóa biến thể: `SELECT … WHERE id IN (…) ORDER BY id FOR UPDATE`. Khóa `FOR SHARE` sản phẩm và shop, để việc ngừng bán hoặc khóa shop không chen vào giữa.
4. Kiểm tra bước 4 và 5 ở mục 7, trên dữ liệu vừa khóa.
5. Tính tổng bằng giá vừa đọc, so với `expected_total`.
6. Trừ kho: `UPDATE … SET stock = stock - ? WHERE id = ? AND stock >= ?`. Điều kiện `stock >= ?` và ràng buộc `CHECK (stock >= 0)` là hai lớp bảo vệ cuối.
7. Tạo đơn theo từng shop, chép tên và giá, ghi lịch sử.
8. Xóa các dòng giỏ đã đặt.

### 10.2 Transaction và khóa

Một transaction, mức `READ COMMITTED`.

- **Khóa theo `id` tăng dần.** Hai người đặt cùng hai món theo thứ tự ngược nhau sẽ khóa chéo nếu mỗi người khóa theo thứ tự trong giỏ của mình.
- Không gọi cổng thanh toán, không gửi email trong transaction.
- Đặt `lock_timeout` 3 giây. Hết giờ thì trả 503 `BUSY` kèm `Retry-After`, client thử lại với cùng key.

### 10.3 Bảng đọc và ghi

| Bảng                                                | Thao tác                            | Điều kiện                             |
| --------------------------------------------------- | ----------------------------------- | ------------------------------------- |
| `t_checkout`                                        | INSERT                              | Unique (`user_id`, `idempotency_key`) |
| `t_cart_item`                                       | SELECT, DELETE                      | `id IN (…)`, giỏ của người gọi        |
| `mst_product_variant`                               | SELECT … FOR UPDATE, UPDATE `stock` | Qua `public-api` của `catalog`        |
| `mst_product`, `mst_shop`                           | SELECT … FOR SHARE                  | Qua `public-api`                      |
| `t_order`, `t_order_item`, `t_order_status_history` | INSERT                              | `actor = BUYER`                       |

### 10.4 Việc làm sau commit

Từ M5: đưa việc gửi email và, với trả online, việc tự hủy sau 15 phút vào queue. Đưa vào queue thất bại không làm hỏng đơn; một tác vụ quét mỗi phút tìm checkout quá hạn còn sót.

### 10.5 Idempotency

Phạm vi: theo người dùng, giữ vĩnh viễn cùng checkout.

| Tình huống                             | Kết quả                                                                    |
| -------------------------------------- | -------------------------------------------------------------------------- |
| Cùng key, cùng nội dung                | 201 với đúng checkout cũ, trạng thái hiện tại                              |
| Cùng key, khác nội dung                | 409 `IDEMPOTENCY_KEY_REUSED`                                               |
| Hai request cùng key tới cùng lúc      | Request sau chờ ở unique index; request trước commit thì nó trả kết quả cũ |
| Lần trước thất bại (hết hàng, đổi giá) | Transaction đã rollback nên key còn trống, dùng lại được                   |

## 11. Lịch sử và log

Ghi lịch sử trạng thái đầu tiên của mỗi đơn. Log `order.placed` với `checkout_id`, số đơn, thời gian chờ khóa. Không log địa chỉ, điện thoại.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-ORD-001 → TC-ORD-006, TC-ORD-011. Chạy 50 request cùng lúc trên PostgreSQL thật, không dùng mock.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                                  | Giả định đang dùng  |
| --- | -------------------------------------------------------- | ------------------- |
| 1   | `t_checkout` cần thêm cột `status`, `expires_at`, `note` | Thêm ở migration M4 |
| 2   | Một người đặt quá nhiều đơn COD rồi không nhận           | Chưa giới hạn       |
