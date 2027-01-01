# BU-07: Đơn của tôi

## 1. Thông tin màn hình

| Hạng mục   | Nội dung  |
| ---------- | --------- |
| Screen ID  | BU-07     |
| App        | buyer     |
| Đường dẫn  | `/orders` |
| Người dùng | BUYER     |
| Milestone  | M4        |
| Trạng thái | Nháp      |

## 2. Mục đích

Người mua xem các đơn đã đặt và làm nhanh việc cần làm.

## 3. Điều kiện truy cập

Cần đăng nhập. Chưa đăng nhập thì sang [BU-03](BU-03-login.md), xong quay lại đúng trang này.

## 4. Di chuyển màn hình

| Từ                         | Hành động                    | Tới                            |
| -------------------------- | ---------------------------- | ------------------------------ |
| Thanh đầu trang            | Tên tài khoản, "Đơn của tôi" | BU-07                          |
| [BU-06](BU-06-checkout.md) | Đặt xong                     | BU-07                          |
| I03                        | Bấm một đơn                  | [BU-08](BU-08-order-detail.md) |
| I04                        | Thanh toán (M5)              | Trang VNPay                    |

## 5. Bố cục

Chưa có giao diện.

Một cột: thanh tab, ô tìm, rồi các thẻ đơn. Mỗi thẻ: tên shop và trạng thái ở trên, các món ở giữa, tổng tiền và nút ở dưới.

## 6. Thành phần

### Danh sách

| ID  | Tên           | Loại       | Input | Bắt buộc | Mặc định | Nguồn               | Mô tả                                               |
| --- | ------------- | ---------- | ----- | -------- | -------- | ------------------- | --------------------------------------------------- |
| I01 | Tab           | Tab        | Có    | -        | Tất cả   | `status`            | Tất cả và 6 trạng thái, chữ theo góc nhìn người mua |
| I02 | Tìm kiếm      | Ô tìm kiếm | Có    | Không    | Rỗng     | `keyword`           | Mã đơn, shop hoặc sản phẩm                          |
| I03 | Đơn           | Thẻ        | -     | -        | 20 đơn   | `data[]`            | Shop, trạng thái, các món, tổng tiền                |
| I04 | Việc làm được | Nút        | -     | -        | -        | `available_actions` | Thanh toán, Hủy, Đã nhận hàng, Đánh giá             |

## 7. Validation

Không có ô nhập.

## 8. Sự kiện

| ID  | Loại | Khi nào                            | Xử lý                                                           |
| --- | ---- | ---------------------------------- | --------------------------------------------------------------- |
| E01 | api  | Mở màn hình, đổi bộ lọc hoặc trang | Gọi [BU-07-API-01](../../api/buyer/BU-07-API-01-list-orders.md) |
| E02 | api  | Bấm nút ở I04                      | Xử lý như [BU-08](BU-08-order-detail.md), rồi tải lại danh sách |

## 9. API sử dụng

| API ID                                                                                                                                                                                      | Dùng ở sự kiện | Trường gửi lên lấy từ đâu    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- | ---------------------------- |
| [BU-07-API-01](../../api/buyer/BU-07-API-01-list-orders.md) Danh sách                                                                                                                       | E01            | I01, I02, trang              |
| [BU-08-API-02](../../api/buyer/BU-08-API-02-cancel-order.md), [BU-08-API-03](../../api/buyer/BU-08-API-03-receive-order.md), [BU-06-API-02](../../api/buyer/BU-06-API-02-create-payment.md) | E02            | `id` đơn, hoặc `checkout_id` |

## 10. Thông báo

Không áp dụng.

## 11. Trạng thái và lỗi

| Tình huống | Giao diện                           |
| ---------- | ----------------------------------- |
| Đang tải   | Khung xám giữ chỗ                   |
| Tải lỗi    | Khung lỗi, có nút Thử lại           |
| Rỗng       | "Chưa có đơn nào", nút Mua sắm ngay |

## 12. Liên quan

- Quy tắc: [ORD-08](../../business-rules/04-ordering.md), [ORD-10](../../business-rules/04-ordering.md)
- Test case: TC-ORD-010
- Task: M4-UI-03

## 13. Chưa chốt

| #   | Câu hỏi  | Giả định đang dùng |
| --- | -------- | ------------------ |
| -   | Không có | -                  |
