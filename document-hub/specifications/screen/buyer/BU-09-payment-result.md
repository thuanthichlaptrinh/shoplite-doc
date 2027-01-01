# BU-09: Kết quả thanh toán

## 1. Thông tin màn hình

| Hạng mục   | Nội dung          |
| ---------- | ----------------- |
| Screen ID  | BU-09             |
| App        | buyer             |
| Đường dẫn  | `/payment/result` |
| Người dùng | BUYER             |
| Milestone  | M5                |
| Trạng thái | Nháp              |

## 2. Mục đích

Cho người mua biết chắc đã trả tiền hay chưa sau khi từ VNPay quay về, và làm tiếp được nếu chưa.

## 3. Điều kiện truy cập

Cần đăng nhập. Chưa đăng nhập thì sang [BU-03](BU-03-login.md), xong quay lại đúng trang này.

## 4. Di chuyển màn hình

| Từ    | Hành động             | Tới                          |
| ----- | --------------------- | ---------------------------- |
| VNPay | Trả xong hoặc bấm hủy | BU-09                        |
| I03   | Xem đơn               | [BU-07](BU-07-order-list.md) |
| I03   | Thanh toán lại        | Trang VNPay                  |

## 5. Bố cục

Chưa có giao diện.

Một thẻ ở giữa: biểu tượng kết quả, câu giải thích, tổng tiền, các nút.

## 6. Thành phần

### Nội dung

| ID  | Tên                                        | Loại              | Input | Bắt buộc | Mặc định      | Nguồn                                | Mô tả                                                 |
| --- | ------------------------------------------ | ----------------- | ----- | -------- | ------------- | ------------------------------------ | ----------------------------------------------------- |
| I01 | Kết quả                                    | Biểu tượng và câu | -     | -        | Đang kiểm tra | `status`                             | Đang kiểm tra, Đã thanh toán, Chưa thanh toán, Đã hủy |
| I02 | Tổng tiền, hạn trả                         | Chữ, đếm ngược    | -     | -        | -             | `total`, `expires_at`, `server_time` |                                                       |
| I03 | Xem đơn, Thanh toán lại, Hủy, Kiểm tra lại | Nút               | -     | -        | -             | `status`                             | Theo từng kết quả                                     |

## 7. Validation

Không có ô nhập.

## 8. Sự kiện

| ID  | Loại | Khi nào        | Xử lý                                                                                                                 |
| --- | ---- | -------------- | --------------------------------------------------------------------------------------------------------------------- |
| E01 | api  | Mở màn hình    | Gọi [BU-09-API-01](../../api/buyer/BU-09-API-01-get-checkout.md) ngay, rồi mỗi 2 giây tới khi hết chờ, tối đa 30 giây |
| E02 | api  | Thanh toán lại | Gọi [BU-06-API-02](../../api/buyer/BU-06-API-02-create-payment.md)                                                    |
| E03 | api  | Xác nhận hủy   | Gọi [BU-09-API-02](../../api/buyer/BU-09-API-02-cancel-checkout.md)                                                   |
| E04 | api  | Đếm ngược về 0 | Gọi lại E01 một lần                                                                                                   |

## 9. API sử dụng

| API ID                                                                  | Dùng ở sự kiện | Trường gửi lên lấy từ đâu |
| ----------------------------------------------------------------------- | -------------- | ------------------------- |
| [BU-09-API-01](../../api/buyer/BU-09-API-01-get-checkout.md) Trạng thái | E01, E04       | `checkout_id` trên URL    |
| [BU-06-API-02](../../api/buyer/BU-06-API-02-create-payment.md) Trả lại  | E02            | `checkout_id`             |
| [BU-09-API-02](../../api/buyer/BU-09-API-02-cancel-checkout.md) Hủy     | E03            | `checkout_id`             |

## 10. Thông báo

Không áp dụng.

## 11. Trạng thái và lỗi

| Tình huống                                 | Giao diện                                                                                       |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| Cổng báo thành công nhưng webhook chưa tới | Vẫn hiện "Đang kiểm tra". **Không** kết luận theo tham số trên URL                              |
| Quá 30 giây                                | "Chưa nhận được kết quả từ ngân hàng. Nếu đã bị trừ tiền, đơn sẽ tự cập nhật", nút Kiểm tra lại |
| `PAID`                                     | Nút Xem đơn                                                                                     |
| `CANCELLED`                                | Nêu lý do quá hạn hoặc đã hủy; đã bị trừ tiền thì ShopLite sẽ hoàn lại                          |

## 12. Liên quan

- Quy tắc: [PAY-03](../../business-rules/05-payment.md), [PAY-06 → PAY-08](../../business-rules/05-payment.md)
- Task: M5-UI-01

## 13. Chưa chốt

| #   | Câu hỏi  | Giả định đang dùng |
| --- | -------- | ------------------ |
| -   | Không có | -                  |
