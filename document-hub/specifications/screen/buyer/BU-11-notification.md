# BU-11: Thông báo

## 1. Thông tin màn hình

| Hạng mục   | Nội dung                            |
| ---------- | ----------------------------------- |
| Screen ID  | BU-11                               |
| App        | buyer                               |
| Đường dẫn  | `Khung bật ra trên thanh đầu trang` |
| Người dùng | BUYER, SELLER                       |
| Milestone  | M6                                  |
| Trạng thái | Nháp                                |

## 2. Mục đích

Người mua và người bán biết ngay khi đơn đổi trạng thái. Hai app dùng chung một khối.

## 3. Điều kiện truy cập

Cần đăng nhập. Chưa đăng nhập thì sang [BU-03](BU-03-login.md), xong quay lại đúng trang này.

## 4. Di chuyển màn hình

| Từ              | Hành động         | Tới                                                                                                      |
| --------------- | ----------------- | -------------------------------------------------------------------------------------------------------- |
| Thanh đầu trang | Bấm chuông        | BU-11                                                                                                    |
| I02             | Bấm một thông báo | [BU-08](BU-08-order-detail.md) ở app người mua, [SE-06](../seller/SE-06-order-detail.md) ở app người bán |

## 5. Bố cục

Chưa có giao diện.

Khung bật ra dưới chuông, rộng khoảng 380 px. Màn hình hẹp thì mở toàn màn hình.

## 6. Thành phần

### Nội dung

| ID  | Tên              | Loại             | Input | Bắt buộc | Mặc định | Nguồn          | Mô tả                                                                        |
| --- | ---------------- | ---------------- | ----- | -------- | -------- | -------------- | ---------------------------------------------------------------------------- |
| I01 | Chuông           | Biểu tượng có số | -     | -        | -        | `unread_count` | Trên 99 thì hiện `99+`                                                       |
| I02 | Thông báo        | Danh sách cuộn   | -     | -        | 20 mục   | `data[]`       | Câu ghép từ `type` và `params` theo ngôn ngữ đang chọn; chưa đọc thì có chấm |
| I03 | Đánh dấu đọc hết | Nút              | -     | -        | -        | -              |                                                                              |

## 7. Validation

Không có ô nhập.

## 8. Sự kiện

| ID  | Loại | Khi nào                  | Xử lý                                                                                                                                                          |
| --- | ---- | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| E01 | api  | Mở app                   | Gọi [NOTI-API-01](../../api/notification/NOTI-API-01-list-notifications.md) lấy số chưa đọc, nối [NOTI-API-04](../../api/notification/NOTI-API-04-realtime.md) |
| E02 | api  | Có thông báo mới         | Thêm lên đầu, tăng số, tải lại đơn đang mở nếu đúng đơn đó                                                                                                     |
| E03 | api  | Cuộn tới cuối            | Gọi NOTI-API-01 với `cursor`                                                                                                                                   |
| E04 | api  | Bấm một thông báo        | Gọi [NOTI-API-02](../../api/notification/NOTI-API-02-read-notification.md), mở đơn, không chờ kết quả                                                          |
| E05 | api  | Đọc hết                  | Gọi [NOTI-API-03](../../api/notification/NOTI-API-03-read-all.md) với `id` mới nhất đang hiện                                                                  |
| E06 | api  | Nối lại sau khi mất mạng | Gọi lại NOTI-API-01                                                                                                                                            |

## 9. API sử dụng

| API ID                                                                            | Dùng ở sự kiện | Trường gửi lên lấy từ đâu     |
| --------------------------------------------------------------------------------- | -------------- | ----------------------------- |
| [NOTI-API-01](../../api/notification/NOTI-API-01-list-notifications.md) Danh sách | E01, E03, E06  | `audience` theo app, `cursor` |
| [NOTI-API-04](../../api/notification/NOTI-API-04-realtime.md) Kênh đẩy            | E01, E02       | Access token                  |
| [NOTI-API-02](../../api/notification/NOTI-API-02-read-notification.md) Đã đọc     | E04            | `id`                          |
| [NOTI-API-03](../../api/notification/NOTI-API-03-read-all.md) Đọc hết             | E05            | `audience`, `up_to_id`        |

## 10. Thông báo

Không áp dụng.

## 11. Trạng thái và lỗi

| Tình huống        | Giao diện                                         |
| ----------------- | ------------------------------------------------- |
| Chưa có thông báo | "Chưa có thông báo nào"                           |
| Mất kết nối       | Không báo lỗi; tự nối lại, giãn dần thời gian chờ |
| Tải lỗi           | Khung lỗi, có nút Thử lại                         |

## 12. Liên quan

- Quy tắc: [NOTI-01](../../business-rules/06-engagement.md), [NOTI-02](../../business-rules/06-engagement.md)
- Task: M6-UI-02

## 13. Chưa chốt

| #   | Câu hỏi  | Giả định đang dùng |
| --- | -------- | ------------------ |
| -   | Không có | -                  |
