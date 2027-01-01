# SE-08: Quản lý voucher

## 1. Thông tin màn hình

| Hạng mục   | Nội dung    |
| ---------- | ----------- |
| Screen ID  | SE-08       |
| App        | seller      |
| Đường dẫn  | `/vouchers` |
| Người dùng | SELLER      |
| Milestone  | M6, đề xuất |
| Trạng thái | Nháp        |

## 2. Mục đích

Người bán tạo mã giảm giá cho shop và theo dõi lượt dùng.

## 3. Điều kiện truy cập

Cần đăng nhập và đã mở shop. Chưa đăng nhập thì sang [SE-01](SE-01-login.md), chưa có shop thì sang [SE-02](SE-02-shop.md).

## 4. Di chuyển màn hình

| Từ        | Hành động      | Tới   |
| --------- | -------------- | ----- |
| Menu trái | Chọn "Voucher" | SE-08 |

## 5. Bố cục

Chưa có giao diện.

Như [SE-05](SE-05-order-list.md): tab, bảng, phân trang. Tạo và sửa mở trong hộp thoại ở giữa màn hình.

## 6. Thành phần

### Danh sách

| ID  | Tên         | Loại          | Input | Bắt buộc | Mặc định      | Nguồn    | Mô tả                                                                     |
| --- | ----------- | ------------- | ----- | -------- | ------------- | -------- | ------------------------------------------------------------------------- |
| I01 | Tạo voucher | Nút           | -     | -        | -             | -        | Mở hộp thoại                                                              |
| I02 | Tab         | Tab           | Có    | -        | Tất cả        | `status` | Sắp chạy, Đang chạy, Đã kết thúc, Đã dừng                                 |
| I03 | Bảng        | Bảng          | -     | -        | Mới tạo trước | `data[]` | Mã, mức giảm, điều kiện, đã dùng trên tổng lượt, trạng thái kèm thời gian |
| I04 | Sửa, Dừng   | Nút trên dòng | -     | -        | -             | `status` | Sửa chỉ khi sắp chạy; Dừng có hỏi xác nhận                                |

### Hộp thoại

| ID  | Tên                    | Loại                 | Input | Bắt buộc           | Mặc định   | Nguồn                             | Mô tả                                             |
| --- | ---------------------- | -------------------- | ----- | ------------------ | ---------- | --------------------------------- | ------------------------------------------------- |
| I10 | Mã                     | Ô nhập               | Có    | Có                 | Rỗng       | `code`                            | 4 tới 20 ký tự, tự đổi sang chữ hoa               |
| I11 | Loại, mức giảm         | Chọn một, ô số       | Có    | Có                 | Số tiền    | `discount_type`, `discount_value` |                                                   |
| I12 | Giảm tối đa            | Ô số                 | Có    | Khi giảm phần trăm | Trống      | `max_discount`                    | Ẩn khi giảm số tiền                               |
| I13 | Đơn tối thiểu, số lượt | Hai ô số             | Có    | Có                 | 0; 100     | `min_order`, `usage_limit`        |                                                   |
| I14 | Thời gian              | Chọn khoảng ngày giờ | Có    | Có                 | Từ bây giờ | `starts_at`, `ends_at`            | Nhập theo giờ Việt Nam, gửi UTC                   |
| I15 | Ví dụ                  | Chữ                  | -     | -                  | -          | Form                              | "Đơn 300.000 được giảm 30.000", đổi theo khi nhập |

## 7. Validation

| ID  | Thành phần  | Điều kiện               | Message key             |
| --- | ----------- | ----------------------- | ----------------------- |
| V01 | I10 tới I14 | Không để trống          | `validation.required`   |
| V02 | I10         | Chữ hoa không dấu và số | `validation.format`     |
| V03 | I11         | Phần trăm từ 1 tới 90   | `validation.max`        |
| V04 | I14         | Kết thúc sau bắt đầu    | `validation.date_order` |

## 8. Sự kiện

| ID  | Loại | Khi nào                         | Xử lý                                                                                                                                                    |
| --- | ---- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| E01 | api  | Mở màn hình, đổi tab hoặc trang | Gọi [SE-08-API-01](../../api/seller/SE-08-API-01-list-vouchers.md)                                                                                       |
| E02 | api  | Lưu                             | Kiểm tra mục 7, gọi [SE-08-API-02](../../api/seller/SE-08-API-02-create-voucher.md) hoặc [SE-08-API-03](../../api/seller/SE-08-API-03-update-voucher.md) |
| E03 | api  | Xác nhận dừng                   | Gọi [SE-08-API-04](../../api/seller/SE-08-API-04-stop-voucher.md)                                                                                        |

## 9. API sử dụng

| API ID                                                                   | Dùng ở sự kiện | Trường gửi lên lấy từ đâu |
| ------------------------------------------------------------------------ | -------------- | ------------------------- |
| [SE-08-API-01](../../api/seller/SE-08-API-01-list-vouchers.md) Danh sách | E01            | I02, trang                |
| [SE-08-API-02](../../api/seller/SE-08-API-02-create-voucher.md) Tạo      | E02            | I10 tới I14               |
| [SE-08-API-03](../../api/seller/SE-08-API-03-update-voucher.md) Sửa      | E02            | Như trên, `lock_version`  |
| [SE-08-API-04](../../api/seller/SE-08-API-04-stop-voucher.md) Dừng       | E03            | `id` của dòng             |

## 10. Thông báo

| Message key                        | Nội dung                        | Hiện ở đâu    |
| ---------------------------------- | ------------------------------- | ------------- |
| `voucher.saved`, `voucher.stopped` | Đã lưu voucher; Đã dừng voucher | Thông báo nổi |

## 11. Trạng thái và lỗi

| Tình huống  | Giao diện                                         |
| ----------- | ------------------------------------------------- |
| Tải lỗi     | Khung lỗi, có nút Thử lại                         |
| Rỗng        | "Chưa có voucher nào"                             |
| 409 khi sửa | Voucher vừa bắt đầu chạy: đóng hộp thoại, tải lại |

## 12. Liên quan

- Quy tắc: [VOU-01 → VOU-03](../../business-rules/06-engagement.md)
- Task: chưa có, thêm khi màn được duyệt

## 13. Chưa chốt

| #   | Câu hỏi  | Giả định đang dùng |
| --- | -------- | ------------------ |
| -   | Không có | -                  |
