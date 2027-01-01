# SE-07: Tổng quan của shop

## 1. Thông tin màn hình

| Hạng mục   | Nội dung |
| ---------- | -------- |
| Screen ID  | SE-07    |
| App        | seller   |
| Đường dẫn  | `/`      |
| Người dùng | SELLER   |
| Milestone  | M4       |
| Trạng thái | Nháp     |

## 2. Mục đích

Mở app ra là biết việc cần làm ngay và shop đang bán thế nào.

## 3. Điều kiện truy cập

Cần đăng nhập và đã mở shop. Chưa đăng nhập thì sang [SE-01](SE-01-login.md), chưa có shop thì sang [SE-02](SE-02-shop.md).

## 4. Di chuyển màn hình

| Từ                      | Hành động        | Tới                                                                        |
| ----------------------- | ---------------- | -------------------------------------------------------------------------- |
| [SE-01](SE-01-login.md) | Đăng nhập xong   | SE-07                                                                      |
| I02                     | Bấm một con số   | [SE-05](SE-05-order-list.md) hoặc [SE-03](SE-03-product-list.md), đúng tab |
| I05                     | Bấm một sản phẩm | [SE-04](SE-04-product-form.md)                                             |

## 5. Bố cục

![Tổng quan của shop](../../../project-overview/images/SE-07.webp)

## 6. Thành phần

### Nội dung

| ID  | Tên               | Loại                  | Input | Bắt buộc | Mặc định           | Nguồn                                                 | Mô tả                                                                        |
| --- | ----------------- | --------------------- | ----- | -------- | ------------------ | ----------------------------------------------------- | ---------------------------------------------------------------------------- |
| I01 | Gợi ý             | Dải màu, nút          | -     | -        | -                  | `order_counts`                                        | Có đơn chờ xác nhận thì nhắc xử lý, không thì nhắc đăng thêm sản phẩm        |
| I02 | Việc cần làm      | 4 thẻ, mỗi thẻ 2 số   | -     | -        | -                  | `order_counts`, `sold_out_products`, `draft_products` | Cần xử lý, Vận chuyển, Sản phẩm, Vấn đề                                      |
| I03 | Doanh số          | Số lớn, biểu đồ đường | -     | -        | -                  | `days[]`, `current`, `previous`                       | Hai đường: kỳ này và kỳ trước. Kèm phần trăm thay đổi                        |
| I04 | Kỳ                | Chọn một              | Có    | -        | 7 ngày             | `days`                                                | 7 hoặc 14 ngày                                                               |
| I05 | Hiệu quả sản phẩm | Bảng                  | -     | -        | Doanh số cao trước | `products[]`                                          | Đã bán, doanh số kèm thay đổi, tồn kho. Tìm và sắp xếp ngay trên trình duyệt |
| I06 | Sắp hết hàng      | Danh sách             | -     | -        | -                  | `low_stock[]`                                         | Tối đa 6 biến thể                                                            |

## 7. Validation

Không có ô nhập.

## 8. Sự kiện

| ID  | Loại   | Khi nào             | Xử lý                                                                                                  |
| --- | ------ | ------------------- | ------------------------------------------------------------------------------------------------------ |
| E01 | api    | Mở màn hình, đổi kỳ | Gọi [SE-07-API-01](../../api/seller/SE-07-API-01-dashboard.md). Đổi kỳ thì giữ số cũ tới khi có số mới |
| E02 | screen | Tìm, sắp xếp ở I05  | Không gọi API                                                                                          |

## 9. API sử dụng

| API ID                                                             | Dùng ở sự kiện | Trường gửi lên lấy từ đâu |
| ------------------------------------------------------------------ | -------------- | ------------------------- |
| [SE-07-API-01](../../api/seller/SE-07-API-01-dashboard.md) Số liệu | E01            | `days` ← I04              |

## 10. Thông báo

Không áp dụng.

## 11. Trạng thái và lỗi

| Tình huống                | Giao diện                                                  |
| ------------------------- | ---------------------------------------------------------- |
| Đang tải                  | Khung xám giữ chỗ                                          |
| Tải lỗi                   | Khung lỗi, có nút Thử lại                                  |
| Shop mới, chưa có đơn     | Biểu đồ phẳng ở 0, bảng ghi "Chưa có đơn nào trong kỳ này" |
| Kỳ trước không có dữ liệu | "Chưa có dữ liệu kỳ trước" thay cho phần trăm              |

## 12. Liên quan

- Quy tắc: [SHOP-06](../../business-rules/03-shop.md)
- Task: M4-UI-04

## 13. Chưa chốt

| #   | Câu hỏi  | Giả định đang dùng |
| --- | -------- | ------------------ |
| -   | Không có | -                  |
