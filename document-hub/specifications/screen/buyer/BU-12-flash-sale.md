# BU-12: Flash sale

## 1. Thông tin màn hình

| Hạng mục   | Nội dung      |
| ---------- | ------------- |
| Screen ID  | BU-12         |
| App        | buyer         |
| Đường dẫn  | `/flash-sale` |
| Người dùng | Khách         |
| Milestone  | M7            |
| Trạng thái | Nháp          |

## 2. Mục đích

Người mua xem các món giá sốc của đợt đang chạy hoặc sắp tới.

## 3. Điều kiện truy cập

Không cần đăng nhập.

## 4. Di chuyển màn hình

| Từ                     | Hành động                     | Tới                                                              |
| ---------------------- | ----------------------------- | ---------------------------------------------------------------- |
| [BU-01](BU-01-home.md) | Khối Flash Sale, "Xem tất cả" | BU-12                                                            |
| I03                    | Bấm một món                   | [BU-04](BU-04-product-detail.md), đã chọn sẵn biến thể đang sale |

## 5. Bố cục

Chưa có giao diện.

Dải tiêu đề màu cam có tên đợt và đồng hồ, bên dưới là lưới sản phẩm như [BU-13](BU-13-search.md).

## 6. Thành phần

### Nội dung

| ID  | Tên       | Loại            | Input | Bắt buộc | Mặc định | Nguồn                                 | Mô tả                                                                   |
| --- | --------- | --------------- | ----- | -------- | -------- | ------------------------------------- | ----------------------------------------------------------------------- |
| I01 | Đợt       | Tên, trạng thái | -     | -        | -        | `name`, `status`                      | Đang diễn ra, Sắp bắt đầu                                               |
| I02 | Đếm ngược | Giờ phút giây   | -     | -        | -        | `starts_at`, `ends_at`, `server_time` | Theo giờ server, không theo giờ máy                                     |
| I03 | Món       | Lưới thẻ        | -     | -        | -        | `items[]`                             | Giá sale, giá thường gạch ngang, thanh "Đã bán 64/100"; hết suất thì mờ |

## 7. Validation

Không có ô nhập.

## 8. Sự kiện

| ID  | Loại | Khi nào        | Xử lý                                                                                 |
| --- | ---- | -------------- | ------------------------------------------------------------------------------------- |
| E01 | api  | Mở màn hình    | Gọi [BU-12-API-01](../../api/buyer/BU-12-API-01-current-flash-sale.md)                |
| E02 | api  | Đang diễn ra   | Gọi lại mỗi 15 giây khi tab đang hiện                                                 |
| E03 | api  | Đếm ngược về 0 | Gọi lại sau một khoảng ngẫu nhiên 0 tới 3 giây, để mọi máy không dồn vào cùng một lúc |

## 9. API sử dụng

| API ID                                                                          | Dùng ở sự kiện | Trường gửi lên lấy từ đâu |
| ------------------------------------------------------------------------------- | -------------- | ------------------------- |
| [BU-12-API-01](../../api/buyer/BU-12-API-01-current-flash-sale.md) Đợt hiện tại | E01, E02, E03  | Không gửi gì              |

## 10. Thông báo

Không áp dụng.

## 11. Trạng thái và lỗi

| Tình huống       | Giao diện                                                                            |
| ---------------- | ------------------------------------------------------------------------------------ |
| Đang tải         | Khung xám giữ chỗ                                                                    |
| Không có đợt nào | "Chưa có đợt flash sale nào", nút về trang chủ                                       |
| Tải lỗi          | Khung lỗi, có nút Thử lại                                                            |
| Hết suất lúc đặt | [BU-06](BU-06-checkout.md) nhận 409 `FLASH_SALE_SOLD_OUT`, báo món trở về giá thường |

## 12. Liên quan

- Quy tắc: [FS-01 → FS-05](../../business-rules/07-flash-sale.md)
- Task: M7-UI-01

## 13. Chưa chốt

| #   | Câu hỏi  | Giả định đang dùng |
| --- | -------- | ------------------ |
| -   | Không có | -                  |
