# BU-08: Chi tiết đơn của tôi

## 1. Thông tin màn hình

| Hạng mục   | Nội dung             |
| ---------- | -------------------- |
| Screen ID  | BU-08                |
| App        | buyer                |
| Đường dẫn  | `/orders/:id`        |
| Người dùng | BUYER                |
| Milestone  | M4, bổ sung ở M5, M6 |
| Trạng thái | Nháp                 |

## 2. Mục đích

Người mua theo dõi đơn tới đâu, và hủy, trả tiền, xác nhận đã nhận hoặc đánh giá.

## 3. Điều kiện truy cập

Cần đăng nhập. Chưa đăng nhập thì sang [BU-03](BU-03-login.md), xong quay lại đúng trang này.

## 4. Di chuyển màn hình

| Từ                                                           | Hành động         | Tới                                 |
| ------------------------------------------------------------ | ----------------- | ----------------------------------- |
| [BU-07](BU-07-order-list.md), [BU-11](BU-11-notification.md) | Bấm một đơn       | BU-08                               |
| I06                                                          | Thanh toán (M5)   | Trang VNPay                         |
| I06                                                          | Đánh giá (M6)     | [BU-10](BU-10-review.md)            |
| Nút Chat với shop                                            | Bấm (M6, đề xuất) | [BU-18](BU-18-chat.md), kèm thẻ đơn |

## 5. Bố cục

Chưa có giao diện.

Như [SE-06](../seller/SE-06-order-detail.md): tiến trình ở trên, sản phẩm bên trái, người nhận và tổng tiền bên phải.

## 6. Thành phần

### Nội dung

| ID  | Tên           | Loại      | Input | Bắt buộc | Mặc định | Nguồn                                | Mô tả                                         |
| --- | ------------- | --------- | ----- | -------- | -------- | ------------------------------------ | --------------------------------------------- |
| I01 | Tiến trình    | Các bước  | -     | -        | -        | `history[]`                          | Đơn hủy thì thay bằng khung nêu ai hủy, lý do |
| I02 | Người nhận    | Chữ       | -     | -        | -        | `recipient_name`, `phone`, `address` |                                               |
| I03 | Sản phẩm      | Danh sách | -     | -        | -        | `items[]`                            | Tên và giá lúc mua. Bấm vào thì mở BU-04      |
| I04 | Tổng tiền     | Bảng nhỏ  | -     | -        | -        | `total`                              |                                               |
| I05 | Hạn trả tiền  | Đếm ngược | -     | -        | -        | BU-09-API-01                         | **Từ M5**, chỉ khi chờ thanh toán             |
| I06 | Việc làm được | Nút       | -     | -        | -        | `available_actions`                  | Chỉ hiện việc server cho phép                 |

### Hộp thoại hủy

| ID  | Tên   | Loại                      | Input | Bắt buộc | Mặc định | Nguồn    | Mô tả                                                       |
| --- | ----- | ------------------------- | ----- | -------- | -------- | -------- | ----------------------------------------------------------- |
| I10 | Lý do | Chọn một, có ô Lý do khác | Có    | Có       | Trống    | `reason` | Đổi ý; Muốn đổi phân loại; Tìm được giá tốt hơn; Lý do khác |

## 7. Validation

| ID  | Thành phần | Điều kiện      | Message key           |
| --- | ---------- | -------------- | --------------------- |
| V01 | I10        | Không để trống | `validation.required` |

## 8. Sự kiện

| ID  | Loại | Khi nào                     | Xử lý                                                                                                                              |
| --- | ---- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| E01 | api  | Mở màn hình                 | Gọi [BU-08-API-01](../../api/buyer/BU-08-API-01-get-order.md)                                                                      |
| E02 | api  | Gửi hộp thoại hủy           | Gọi [BU-08-API-02](../../api/buyer/BU-08-API-02-cancel-order.md)                                                                   |
| E03 | api  | Xác nhận đã nhận hàng       | Hỏi lại, rồi gọi [BU-08-API-03](../../api/buyer/BU-08-API-03-receive-order.md)                                                     |
| E04 | api  | Thanh toán (M5)             | Gọi [BU-06-API-02](../../api/buyer/BU-06-API-02-create-payment.md), chuyển sang VNPay                                              |
| E05 | api  | Hủy khi chờ thanh toán (M5) | Hỏi lại, **nêu rõ các đơn khác cùng lần đặt cũng bị hủy**, rồi gọi [BU-09-API-02](../../api/buyer/BU-09-API-02-cancel-checkout.md) |

## 9. API sử dụng

| API ID                                                                       | Dùng ở sự kiện | Trường gửi lên lấy từ đâu |
| ---------------------------------------------------------------------------- | -------------- | ------------------------- |
| [BU-08-API-01](../../api/buyer/BU-08-API-01-get-order.md) Chi tiết           | E01            | `id` trên URL             |
| [BU-08-API-02](../../api/buyer/BU-08-API-02-cancel-order.md) Hủy             | E02            | `id`, I10                 |
| [BU-08-API-03](../../api/buyer/BU-08-API-03-receive-order.md) Đã nhận        | E03            | `id`                      |
| [BU-06-API-02](../../api/buyer/BU-06-API-02-create-payment.md) Trả tiền      | E04            | `checkout_id`             |
| [BU-09-API-02](../../api/buyer/BU-09-API-02-cancel-checkout.md) Hủy checkout | E05            | `checkout_id`             |

## 10. Thông báo

| Message key             | Nội dung                                       | Hiện ở đâu    |
| ----------------------- | ---------------------------------------------- | ------------- |
| `order.cancelled`       | Đã hủy đơn                                     | Thông báo nổi |
| `order.received`        | Cảm ơn bạn đã xác nhận                         | Thông báo nổi |
| `order.receive_confirm` | Bạn đã nhận đủ hàng? Sau bước này đơn kết thúc | Hộp xác nhận  |

## 11. Trạng thái và lỗi

| Tình huống | Giao diện                                                       |
| ---------- | --------------------------------------------------------------- |
| Đang tải   | Khung tải                                                       |
| Tải lỗi    | Khung lỗi, có nút Thử lại                                       |
| 404        | Trang không tìm thấy, kể cả khi đơn của người khác              |
| 409        | "Đơn đã đổi trạng thái", tải lại. Hay gặp khi shop vừa xác nhận |

## 12. Liên quan

- Quy tắc: [ORD-08](../../business-rules/04-ordering.md), [ORD-10 → ORD-12](../../business-rules/04-ordering.md), [ORD-14](../../business-rules/04-ordering.md), [PAY-07](../../business-rules/05-payment.md)
- Test case: TC-ORD-006 → TC-ORD-010
- Task: M4-UI-03, M5-UI-01

## 13. Chưa chốt

| #   | Câu hỏi  | Giả định đang dùng |
| --- | -------- | ------------------ |
| -   | Không có | -                  |
