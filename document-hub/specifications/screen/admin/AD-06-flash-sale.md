# AD-06: Quản lý flash sale

## 1. Thông tin màn hình

| Hạng mục   | Nội dung                         |
| ---------- | -------------------------------- |
| Screen ID  | AD-06                            |
| App        | admin                            |
| Đường dẫn  | `/flash-sales`                   |
| Người dùng | Nhân viên có `flash_sale.manage` |
| Milestone  | M7, đề xuất                      |
| Trạng thái | Nháp                             |

## 2. Mục đích

Admin lên lịch đợt flash sale: giờ, sản phẩm, giá và số suất.

## 3. Điều kiện truy cập

Cần đăng nhập và có quyền `flash_sale.manage`. Chưa đăng nhập thì sang [AD-03](AD-03-login.md).

## 4. Di chuyển màn hình

| Từ        | Hành động         | Tới   |
| --------- | ----------------- | ----- |
| Menu trái | Chọn "Flash sale" | AD-06 |

## 5. Bố cục

Chưa có giao diện.

Danh sách như [AD-04](AD-04-shop-list.md). Form mở thành trang riêng `/flash-sales/new` và `/flash-sales/:id`, vì bảng chọn món cần nhiều chỗ.

## 6. Thành phần

### Danh sách

| ID  | Tên      | Loại          | Input | Bắt buộc | Mặc định           | Nguồn    | Mô tả                                                     |
| --- | -------- | ------------- | ----- | -------- | ------------------ | -------- | --------------------------------------------------------- |
| I01 | Tạo đợt  | Nút           | -     | -        | -                  | -        |                                                           |
| I02 | Tab      | Tab           | Có    | -        | Tất cả             | `status` | Sắp chạy, Đang chạy, Đã kết thúc, Đã hủy                  |
| I03 | Bảng     | Bảng          | -     | -        | Bắt đầu muộn trước | `data[]` | Tên, thời gian, số món, đã bán trên tổng suất, trạng thái |
| I04 | Sửa, Hủy | Nút trên dòng | -     | -        | -                  | `status` | Sửa chỉ khi sắp chạy                                      |

### Form

| ID  | Tên               | Loại                      | Input | Bắt buộc | Mặc định | Nguồn                          | Mô tả                        |
| --- | ----------------- | ------------------------- | ----- | -------- | -------- | ------------------------------ | ---------------------------- |
| I10 | Tên, thời gian    | Ô nhập, chọn khoảng giờ   | Có    | Có       | Trống    | `name`, `starts_at`, `ends_at` | Theo giờ Việt Nam, gửi UTC   |
| I11 | Chọn sản phẩm     | Ô tìm, danh sách biến thể | Có    | Có       | Trống    | AD-02-API-01                   | Tối đa 100 biến thể          |
| I12 | Giá sale, số suất | Hai ô số mỗi dòng         | Có    | Có       | Trống    | `sale_price`, `quantity`       | Hiện kèm giá và kho hiện tại |

## 7. Validation

| ID  | Thành phần | Điều kiện                                          | Message key                        |
| --- | ---------- | -------------------------------------------------- | ---------------------------------- |
| V01 | I10, I12   | Không để trống                                     | `validation.required`              |
| V02 | I12        | Giá sale thấp hơn giá hiện tại; suất không quá kho | `business.flash_sale_item_invalid` |
| V03 | I10        | Bắt đầu sau hiện tại ít nhất 10 phút               | `validation.date_order`            |

## 8. Sự kiện

| ID  | Loại | Khi nào              | Xử lý                                                                                                                                                        |
| --- | ---- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| E01 | api  | Mở màn hình, đổi tab | Gọi [AD-06-API-01](../../api/admin/AD-06-API-01-list-flash-sales.md)                                                                                         |
| E02 | api  | Tìm sản phẩm ở I11   | Gọi [AD-02-API-01](../../api/admin/AD-02-API-01-list-products.md)                                                                                            |
| E03 | api  | Lưu                  | Kiểm tra mục 7, gọi [AD-06-API-02](../../api/admin/AD-06-API-02-create-flash-sale.md) hoặc [AD-06-API-03](../../api/admin/AD-06-API-03-update-flash-sale.md) |
| E04 | api  | Xác nhận hủy         | Gọi [AD-06-API-04](../../api/admin/AD-06-API-04-cancel-flash-sale.md)                                                                                        |

## 9. API sử dụng

| API ID                                                                     | Dùng ở sự kiện | Trường gửi lên lấy từ đâu |
| -------------------------------------------------------------------------- | -------------- | ------------------------- |
| [AD-06-API-01](../../api/admin/AD-06-API-01-list-flash-sales.md) Danh sách | E01            | I02, trang                |
| [AD-02-API-01](../../api/admin/AD-02-API-01-list-products.md) Tìm sản phẩm | E02            | `keyword`, `tab=visible`  |
| [AD-06-API-02](../../api/admin/AD-06-API-02-create-flash-sale.md) Tạo      | E03            | I10, I11, I12             |
| [AD-06-API-03](../../api/admin/AD-06-API-03-update-flash-sale.md) Sửa      | E03            | Như trên, `lock_version`  |
| [AD-06-API-04](../../api/admin/AD-06-API-04-cancel-flash-sale.md) Hủy      | E04            | `id`                      |

## 10. Thông báo

| Message key                                | Nội dung               | Hiện ở đâu    |
| ------------------------------------------ | ---------------------- | ------------- |
| `flash_sale.saved`, `flash_sale.cancelled` | Đã lưu đợt; Đã hủy đợt | Thông báo nổi |

## 11. Trạng thái và lỗi

| Tình huống    | Giao diện                 |
| ------------- | ------------------------- |
| Tải lỗi       | Khung lỗi, có nút Thử lại |
| Rỗng          | "Chưa có đợt nào"         |
| 422 trùng giờ | Lỗi dưới ô thời gian      |
| 422 ở một món | Lỗi ở đúng dòng đó        |

## 12. Liên quan

- Quy tắc: [FS-01 → FS-04](../../business-rules/07-flash-sale.md)
- Task: chưa có, thêm khi màn được duyệt

## 13. Chưa chốt

| #   | Câu hỏi                              | Giả định đang dùng          |
| --- | ------------------------------------ | --------------------------- |
| 1   | Chọn biến thể cần API trả `variants` | Xem mục 14 của AD-06-API-02 |
