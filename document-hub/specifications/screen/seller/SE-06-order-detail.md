# SE-06: Chi tiết đơn của shop

## 1. Thông tin màn hình

| Hạng mục   | Nội dung      |
| ---------- | ------------- |
| Screen ID  | SE-06         |
| App        | seller        |
| Đường dẫn  | `/orders/:id` |
| Người dùng | SELLER        |
| Milestone  | M4            |
| Trạng thái | Nháp          |

## 2. Mục đích

Người bán xem đủ thông tin một đơn để đóng gói, rồi chuyển đơn sang bước tiếp theo.

## 3. Điều kiện truy cập

Cần đăng nhập và đã mở shop. Chưa đăng nhập thì sang [SE-01](SE-01-login.md), chưa có shop thì sang [SE-02](SE-02-shop.md).

## 4. Di chuyển màn hình

| Từ                                                      | Hành động         | Tới                                 |
| ------------------------------------------------------- | ----------------- | ----------------------------------- |
| [SE-05](SE-05-order-list.md)                            | Xem chi tiết      | SE-06                               |
| [BU-11](../buyer/BU-11-notification.md) ở app người bán | Bấm một thông báo | SE-06                               |
| Nút Nhắn người mua                                      | Bấm (M6, đề xuất) | [SE-12](SE-12-chat.md), kèm thẻ đơn |

## 5. Bố cục

![Chi tiết đơn của shop](../../../project-overview/images/SE-06.webp)

## 6. Thành phần

### Nội dung

| ID  | Tên                      | Loại           | Input | Bắt buộc | Mặc định | Nguồn                                | Mô tả                                                                                           |
| --- | ------------------------ | -------------- | ----- | -------- | -------- | ------------------------------------ | ----------------------------------------------------------------------------------------------- |
| I01 | Mã đơn, trạng thái       | Tiêu đề        | -     | -        | -        | `code`, `status`                     |                                                                                                 |
| I02 | Tiến trình               | Các bước       | -     | -        | -        | `history[]`                          | Chờ xác nhận, Chờ giao hàng, Đang giao, Đã giao, kèm giờ. Đơn hủy thì thay bằng khung nêu lý do |
| I03 | Sản phẩm                 | Bảng           | -     | -        | -        | `items[]`                            | Ảnh, tên, phân loại, đơn giá, số lượng, thành tiền **lúc mua**                                  |
| I04 | Tổng                     | Chữ            | -     | -        | -        | `total`                              | Phí vận chuyển miễn phí, tổng cộng; từ M6 có dòng giảm giá                                      |
| I05 | Người nhận               | Chữ            | -     | -        | -        | `recipient_name`, `phone`, `address` |                                                                                                 |
| I06 | Lời nhắn                 | Khung chữ      | -     | -        | -        | `note`                               | Trống thì ẩn                                                                                    |
| I07 | Lịch sử                  | Dòng thời gian | -     | -        | -        | `history[]`                          | Mới nhất trước; ai đổi, lúc nào, lý do                                                          |
| I08 | Xác nhận, Giao hàng, Hủy | Nút            | -     | -        | -        | `available_actions`                  | Như [SE-05](SE-05-order-list.md)                                                                |

## 7. Validation

Như hộp thoại hủy ở SE-05.

## 8. Sự kiện

| ID  | Loại | Khi nào       | Xử lý                                                                                            |
| --- | ---- | ------------- | ------------------------------------------------------------------------------------------------ |
| E01 | api  | Mở màn hình   | Gọi [SE-06-API-01](../../api/seller/SE-06-API-01-get-order.md)                                   |
| E02 | api  | Bấm nút ở I08 | Như E02, E03, E04 của [SE-05](SE-05-order-list.md), rồi dùng đơn API trả về để cập nhật màn hình |

## 9. API sử dụng

| API ID                                                                                                                                                                                     | Dùng ở sự kiện | Trường gửi lên lấy từ đâu |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------- | ------------------------- |
| [SE-06-API-01](../../api/seller/SE-06-API-01-get-order.md) Chi tiết                                                                                                                        | E01            | `id` trên URL             |
| [SE-06-API-02](../../api/seller/SE-06-API-02-confirm-order.md), [SE-06-API-03](../../api/seller/SE-06-API-03-ship-order.md), [SE-06-API-04](../../api/seller/SE-06-API-04-cancel-order.md) | E02            | `id`; hủy thì thêm lý do  |

## 10. Thông báo

| Message key                      | Nội dung | Hiện ở đâu |
| -------------------------------- | -------- | ---------- |
| Như [SE-05](SE-05-order-list.md) | -        | -          |

## 11. Trạng thái và lỗi

| Tình huống | Giao diện                                         |
| ---------- | ------------------------------------------------- |
| Đang tải   | Khung tải                                         |
| Tải lỗi    | Khung lỗi, có nút Thử lại                         |
| 404        | Trang không tìm thấy, kể cả khi đơn của shop khác |
| 409        | Thông báo nổi, tải lại đơn                        |

## 12. Liên quan

- Quy tắc: [ORD-08](../../business-rules/04-ordering.md), [ORD-10 → ORD-12](../../business-rules/04-ordering.md), [ORD-14](../../business-rules/04-ordering.md)
- Test case: TC-ORD-006 → TC-ORD-009
- Task: M4-UI-04

## 13. Chưa chốt

| #   | Câu hỏi  | Giả định đang dùng |
| --- | -------- | ------------------ |
| -   | Không có | -                  |
