# BU-09-API-02: Hủy khi chờ thanh toán

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | BU-09-API-02 |
| Khu vực    | buyer        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                                                               |
| ------------------- | ------------------------------------------------------------------------------------------------------ |
| Màn hình dùng       | [BU-08](../../screen/buyer/BU-08-order-detail.md), [BU-09](../../screen/buyer/BU-09-payment-result.md) |
| Module / bảng chính | `ordering` / `t_checkout`, `t_order`                                                                   |
| Loại                | Đổi trạng thái                                                                                         |
| Idempotency         | Không cần key. Gửi lại nhận 409                                                                        |
| Chống ghi đè        | Điều kiện trạng thái                                                                                   |

### 3.2 Mô tả

Hủy cả checkout khi chưa trả tiền: mọi đơn bị hủy, hàng về kho.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/buyer/checkouts/{id}/cancel
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

| Tên  | Kiểu    | Mô tả    |
| ---- | ------- | -------- |
| `id` | integer | Checkout |

### 4.4 Query parameter

Không áp dụng.

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`. Trả checkout như [BU-09-API-01](BU-09-API-01-get-checkout.md), `status` là `CANCELLED`.

### 6.2 Định nghĩa trường

Không áp dụng.

### 6.3 Mã lỗi

| Status | `code`                     | Khi nào                                          | `field` / `message_key` | Frontend xử lý               |
| ------ | -------------------------- | ------------------------------------------------ | ----------------------- | ---------------------------- |
| 400    | `BAD_REQUEST`              | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                       | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`                | Không tồn tại, hoặc ngoài phạm vi ở mục 9        | -                       | Thông báo, tải lại danh sách |
| 409    | `INVALID_STATE_TRANSITION` | Trạng thái hiện tại không cho phép, xem mục 8.1  | -                       | Thông báo, tải lại dữ liệu   |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                            | Áp dụng thế nào ở API này                                                      |
| --------------------------------------------- | ------------------------------------------------------------------------------ |
| [PAY-07](../../business-rules/05-payment.md)  | Chỉ hủy được cả checkout                                                       |
| [ORD-11](../../business-rules/04-ordering.md) | Hàng về kho đúng một lần                                                       |
| [PAY-08](../../business-rules/05-payment.md)  | Tiền về sau khi hủy thì xử lý ở [WH-API-01](../webhook/WH-API-01-vnpay-ipn.md) |

### 8.1 Chuyển trạng thái

| Trạng thái hiện tại | Hành động                   | Trạng thái mới |
| ------------------- | --------------------------- | -------------- |
| `PENDING_PAYMENT`   | Người mua hủy, hoặc quá hạn | `CANCELLED`    |
| `PENDING_PAYMENT`   | Webhook báo đã trả          | `PAID`         |

## 9. Phân quyền

| Vai trò | Phạm vi dữ liệu      |
| ------- | -------------------- |
| `BUYER` | Chỉ dữ liệu của mình |

## 10. Xử lý

### 10.1 Các bước

Đổi trạng thái **checkout** bằng câu có điều kiện trước, rồi mới tới các đơn và kho. Hủy tay, hủy do quá hạn và webhook đều tranh nhau ở đúng câu này, nên chỉ một bên thắng.

### 10.2 Transaction và khóa

Một transaction. Tác vụ hủy quá hạn gọi chung use case này, với `actor = SYSTEM`.

### 10.3 Bảng đọc và ghi

| Bảng                     | Thao tác                  | Điều kiện                                   |
| ------------------------ | ------------------------- | ------------------------------------------- |
| `t_checkout`             | UPDATE                    | `id`, `user_id`, `status = PENDING_PAYMENT` |
| `t_order`                | UPDATE mọi đơn            | `checkout_id`                               |
| `mst_product_variant`    | UPDATE `stock + quantity` | Qua `catalog`, theo `id` tăng dần           |
| `t_order_status_history` | INSERT                    | Mỗi đơn một dòng                            |

### 10.4 Việc làm sau commit

Gửi email hủy. Gỡ việc tự hủy khỏi queue; gỡ không được cũng không sao, vì lúc chạy nó thấy trạng thái đã đổi.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Thêm một dòng `t_order_status_history` trong cùng transaction: từ, tới, ai đổi, lý do.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

**Tác vụ quá hạn:** BullMQ chạy sau 15 phút cho từng checkout, thêm tác vụ quét mỗi phút để bắt các checkout bị sót khi Redis mất dữ liệu.

## 13. Ghi chú test

Cần thử: hủy đúng lúc webhook báo đã trả, chỉ một bên thắng.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
