# SE-05: Danh sách đơn của shop

## 1. Thông tin màn hình

| Hạng mục   | Nội dung  |
| ---------- | --------- |
| Screen ID  | SE-05     |
| App        | seller    |
| Đường dẫn  | `/orders` |
| Người dùng | SELLER    |
| Milestone  | M4        |
| Trạng thái | Nháp      |

## 2. Mục đích

Người bán xem đơn theo trạng thái và xử lý nhanh ngay trên bảng.

## 3. Điều kiện truy cập

Cần đăng nhập và đã mở shop. Chưa đăng nhập thì sang [SE-01](SE-01-login.md), chưa có shop thì sang [SE-02](SE-02-shop.md).

## 4. Di chuyển màn hình

| Từ                          | Hành động                                           | Tới                            |
| --------------------------- | --------------------------------------------------- | ------------------------------ |
| Menu trái                   | Tất cả đơn, Chờ xác nhận, Chờ giao hàng, Đơn đã hủy | SE-05, đúng tab                |
| [SE-07](SE-07-dashboard.md) | Bấm số ở thẻ Cần xử lý                              | SE-05, đúng tab                |
| I05                         | Xem chi tiết                                        | [SE-06](SE-06-order-detail.md) |

## 5. Bố cục

![Danh sách đơn của shop](../../../project-overview/images/SE-05.webp)

## 6. Thành phần

### Danh sách

| ID  | Tên                           | Loại             | Input | Bắt buộc | Mặc định | Nguồn               | Mô tả                                                                                                     |
| --- | ----------------------------- | ---------------- | ----- | -------- | -------- | ------------------- | --------------------------------------------------------------------------------------------------------- |
| I01 | Tab                           | Tab              | Có    | -        | Tất cả   | `status`            | Tất cả và 6 trạng thái, kèm số đơn                                                                        |
| I02 | Tìm kiếm                      | Ô tìm kiếm       | Có    | Không    | Rỗng     | `keyword`           | Mã đơn, người mua hoặc sản phẩm                                                                           |
| I03 | Ngày đặt                      | Chọn khoảng ngày | Có    | Không    | Trống    | `from`, `to`        |                                                                                                           |
| I04 | Bảng                          | Bảng             | -     | -        | 10 dòng  | `data[]`            | Mã và người mua; món đầu và "và N sản phẩm khác"; tổng tiền và cách trả; trạng thái và ngày đặt; thao tác |
| I05 | Xem, Xác nhận, Giao hàng, Hủy | Nút trên dòng    | -     | -        | -        | `available_actions` | Chỉ hiện việc server cho phép                                                                             |

### Hộp thoại hủy đơn

| ID  | Tên          | Loại         | Input | Bắt buộc            | Mặc định | Nguồn    | Mô tả                                                                        |
| --- | ------------ | ------------ | ----- | ------------------- | -------- | -------- | ---------------------------------------------------------------------------- |
| I10 | Lý do        | Chọn một     | Có    | Có                  | Trống    | `reason` | Hết hàng; Không giao được tới địa chỉ này; Người mua yêu cầu hủy; Lý do khác |
| I11 | Ghi rõ lý do | Ô nhiều dòng | Có    | Khi chọn Lý do khác | Rỗng     | `reason` | Tối đa 200                                                                   |

## 7. Validation

| ID  | Thành phần | Điều kiện      | Message key           |
| --- | ---------- | -------------- | --------------------- |
| V01 | I10, I11   | Không để trống | `validation.required` |

## 8. Sự kiện

| ID  | Loại   | Khi nào                            | Xử lý                                                                                                                              |
| --- | ------ | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| E01 | api    | Mở màn hình, đổi bộ lọc hoặc trang | Gọi [SE-05-API-01](../../api/seller/SE-05-API-01-list-orders.md) và [SE-05-API-02](../../api/seller/SE-05-API-02-order-summary.md) |
| E02 | api    | Bấm Xác nhận                       | Gọi [SE-06-API-02](../../api/seller/SE-06-API-02-confirm-order.md), không hỏi lại                                                  |
| E03 | api    | Xác nhận giao hàng                 | Gọi [SE-06-API-03](../../api/seller/SE-06-API-03-ship-order.md). Có hỏi lại, vì sau đó không hủy được                              |
| E04 | api    | Gửi hộp thoại hủy                  | Gọi [SE-06-API-04](../../api/seller/SE-06-API-04-cancel-order.md)                                                                  |
| E05 | screen | Sau E02, E03, E04                  | Tải lại danh sách và số đếm, cả khi bị lỗi 409                                                                                     |

## 9. API sử dụng

| API ID                                                                                                                      | Dùng ở sự kiện | Trường gửi lên lấy từ đâu    |
| --------------------------------------------------------------------------------------------------------------------------- | -------------- | ---------------------------- |
| [SE-05-API-01](../../api/seller/SE-05-API-01-list-orders.md) Danh sách                                                      | E01, E05       | I01, I02, I03; `per_page=10` |
| [SE-05-API-02](../../api/seller/SE-05-API-02-order-summary.md) Số đơn                                                       | E01, E05       | Không gửi gì                 |
| [SE-06-API-02](../../api/seller/SE-06-API-02-confirm-order.md), [SE-06-API-03](../../api/seller/SE-06-API-03-ship-order.md) | E02, E03       | `id` của dòng                |
| [SE-06-API-04](../../api/seller/SE-06-API-04-cancel-order.md) Hủy                                                           | E04            | `id`, lý do ở I10 hoặc I11   |

## 10. Thông báo

| Message key                                      | Nội dung                                                | Hiện ở đâu    |
| ------------------------------------------------ | ------------------------------------------------------- | ------------- |
| `order.done_confirm`, `done_ship`, `done_cancel` | Đã xác nhận; Đang được giao; Đã hủy, hàng đã trả về kho | Thông báo nổi |
| `order.ship_title`                               | Giao đơn {{code}}?                                      | Hộp xác nhận  |

## 11. Trạng thái và lỗi

| Tình huống | Giao diện                                                          |
| ---------- | ------------------------------------------------------------------ |
| Đang tải   | Giữ dữ liệu cũ, bảng mờ đi                                         |
| Tải lỗi    | Khung lỗi, có nút Thử lại                                          |
| Rỗng       | "Không có đơn nào"                                                 |
| 409        | "Đơn đã đổi trạng thái, hãy xem lại", dòng đó cập nhật theo server |

## 12. Liên quan

- Quy tắc: [ORD-10 → ORD-12](../../business-rules/04-ordering.md), [ORD-14](../../business-rules/04-ordering.md)
- Test case: TC-ORD-007 → TC-ORD-009
- Task: M4-UI-04

## 13. Chưa chốt

| #   | Câu hỏi  | Giả định đang dùng |
| --- | -------- | ------------------ |
| -   | Không có | -                  |
