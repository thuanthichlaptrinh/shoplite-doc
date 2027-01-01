# AD-05: Tổng quan quản trị

## 1. Thông tin màn hình

| Hạng mục   | Nội dung                      |
| ---------- | ----------------------------- |
| Screen ID  | AD-05                         |
| App        | admin                         |
| Đường dẫn  | `/`                           |
| Người dùng | Nhân viên có `dashboard.view` |
| Milestone  | M4                            |
| Trạng thái | Nháp                          |

## 2. Mục đích

Admin nắm tình hình toàn sàn trong một màn.

## 3. Điều kiện truy cập

Cần đăng nhập và có quyền `dashboard.view`. Chưa đăng nhập thì sang [AD-03](AD-03-login.md).

## 4. Di chuyển màn hình

| Từ                      | Hành động      | Tới                                                                                                      |
| ----------------------- | -------------- | -------------------------------------------------------------------------------------------------------- |
| [AD-03](AD-03-login.md) | Đăng nhập xong | AD-05                                                                                                    |
| I02                     | Bấm một con số | [AD-04](AD-04-shop-list.md), [AD-02](AD-02-product-list.md) hoặc [AD-01](AD-01-category-list.md), đã lọc |
| I05                     | Bấm một shop   | [AD-04](AD-04-shop-list.md), tìm theo tên shop                                                           |

## 5. Bố cục

![Tổng quan quản trị](../../../project-overview/images/AD-05.webp)

## 6. Thành phần

### Nội dung

| ID  | Tên           | Loại                  | Input | Bắt buộc | Mặc định           | Nguồn                           | Mô tả                                                                |
| --- | ------------- | --------------------- | ----- | -------- | ------------------ | ------------------------------- | -------------------------------------------------------------------- |
| I01 | Gợi ý         | Dải màu, nút          | -     | -        | -                  | `new_shops`                     | Có shop mới thì nhắc xem qua                                         |
| I02 | Số đếm        | 4 thẻ, mỗi thẻ 2 số   | -     | -        | -                  | `counts`                        | Đơn hàng, Shop, Sản phẩm, Danh mục                                   |
| I03 | Doanh số      | Số lớn, biểu đồ đường | -     | -        | -                  | `days[]`, `current`, `previous` | Hai đường: kỳ này và kỳ trước. Kèm phần trăm thay đổi. Cộng mọi shop |
| I04 | Kỳ            | Chọn một              | Có    | -        | 7 ngày             | `days`                          | 7 hoặc 14 ngày                                                       |
| I05 | Shop bán chạy | Bảng                  | -     | -        | Doanh số cao trước | `shops[]`                       | Đơn hàng, doanh số kèm thay đổi, trạng thái                          |

## 7. Validation

Không có ô nhập.

## 8. Sự kiện

| ID  | Loại | Khi nào             | Xử lý                                                         |
| --- | ---- | ------------------- | ------------------------------------------------------------- |
| E01 | api  | Mở màn hình, đổi kỳ | Gọi [AD-05-API-01](../../api/admin/AD-05-API-01-dashboard.md) |

## 9. API sử dụng

| API ID                                                            | Dùng ở sự kiện | Trường gửi lên lấy từ đâu |
| ----------------------------------------------------------------- | -------------- | ------------------------- |
| [AD-05-API-01](../../api/admin/AD-05-API-01-dashboard.md) Số liệu | E01            | `days` ← I04              |

## 10. Thông báo

Không áp dụng.

## 11. Trạng thái và lỗi

| Tình huống                | Giao diện                  |
| ------------------------- | -------------------------- |
| Đang tải                  | Khung xám giữ chỗ          |
| Tải lỗi                   | Khung lỗi, có nút Thử lại  |
| Kỳ trước không có dữ liệu | "Chưa có dữ liệu kỳ trước" |

## 12. Liên quan

- Task: M3-UI-04

## 13. Chưa chốt

| #   | Câu hỏi                                                          | Giả định đang dùng                                      |
| --- | ---------------------------------------------------------------- | ------------------------------------------------------- |
| 1   | Thẻ Đơn hàng bấm vào không đi đâu, vì admin chưa có màn đơn hàng | Để dạng chữ. Có chỗ dẫn tới nếu duyệt màn đề xuất AD-07 |
