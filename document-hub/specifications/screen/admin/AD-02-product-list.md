# AD-02: Quản lý sản phẩm

## 1. Thông tin màn hình

| Hạng mục   | Nội dung                    |
| ---------- | --------------------------- |
| Screen ID  | AD-02                       |
| App        | admin                       |
| Đường dẫn  | `/products`                 |
| Người dùng | Nhân viên có `product.view` |
| Milestone  | M1, M3                      |
| Trạng thái | Đã làm                      |

## 2. Mục đích

Admin xem và tìm mọi sản phẩm trên sàn, ẩn sản phẩm vi phạm và cho hiện lại. Người bán tự thêm, sửa, xóa sản phẩm. Các nút thêm, sửa, xóa của M1 đã gỡ.

## 3. Điều kiện truy cập

Cần đăng nhập và có quyền `product.view`. Thiếu `product.moderate` thì ẩn nút ẩn, hiện lại.

## 4. Di chuyển màn hình

| Từ                         | Hành động                      | Tới                     |
| -------------------------- | ------------------------------ | ----------------------- |
| Menu trái                  | Chọn "Sản phẩm"                | AD-02                   |
| AD-04                      | Chọn "Xem sản phẩm" ở một shop | AD-02, đã lọc theo shop |
| Ô tìm trên thanh đầu trang | Chọn "Tìm trong sản phẩm"      | AD-02, đã có từ khóa    |

## 5. Bố cục

![Quản lý sản phẩm](../../../project-overview/images/AD-02.webp)

## 6. Thành phần

### Danh sách

| ID  | Tên           | Loại               | Input | Bắt buộc | Mặc định           | Nguồn         | Mô tả                                                                                              |
| --- | ------------- | ------------------ | ----- | -------- | ------------------ | ------------- | -------------------------------------------------------------------------------------------------- |
| I01 | Tìm kiếm      | Ô tìm kiếm         | Có    | Không    | Rỗng               | `keyword`     | Tối đa 100 ký tự, bấm Enter hoặc nút tìm mới chạy. Tìm cả theo tên shop                            |
| I02 | Lọc danh mục  | Ô chọn có tìm kiếm | Có    | Không    | Trống              | `category_id` | Hiện cả cây; chọn danh mục cha thì gồm cả danh mục con                                             |
| I03 | Bảng sản phẩm | Bảng               | -     | -        | Mới cập nhật trước | `data[]`      | Cột: sản phẩm (ảnh, tên, danh mục), shop, giá từ, kho, trạng thái, thao tác. Kho bằng 0 thì chữ đỏ |
| I04 | Phân trang    | Phân trang         | Có    | -        | Trang 1, 10 dòng   | `meta`        | Hiện tổng số                                                                                       |

### Kiểm duyệt

| ID  | Tên          | Loại               | Input | Bắt buộc | Mặc định | Nguồn        | Mô tả                                                                                                    |
| --- | ------------ | ------------------ | ----- | -------- | -------- | ------------ | -------------------------------------------------------------------------------------------------------- |
| I30 | Số liệu      | Thẻ                | -     | -        | -        | AD-02-API-08 | Số không bị quản trị ẩn, gồm cả bản nháp và hàng của shop bị khóa; thanh tỷ lệ còn hàng, hết hàng, bị ẩn |
| I31 | Tab          | Tab                | Có    | -        | Tất cả   | `tab`        | Tất cả, Không bị ẩn, Bị ẩn, kèm số lượng                                                                 |
| I32 | Lọc shop     | Ô chọn có tìm kiếm | Có    | Không    | Trống    | `shop_id`    |                                                                                                          |
| I33 | Cột thêm     | Bảng               | -     | -        | -        | `data[]`     | Shop, đã bán (M4), trạng thái kèm ngày cập nhật                                                          |
| I34 | Ẩn, Hiện lại | Nút trên dòng      | -     | -        | -        | `is_hidden`  | Ẩn thì hỏi xác nhận, hiện lại thì không                                                                  |

## 7. Validation

Không có ô nhập cần kiểm tra.

## 8. Sự kiện

| ID  | Loại | Khi nào                        | Xử lý                                                                                                                                |
| --- | ---- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| E01 | api  | Mở màn hình, đổi trang         | Gọi [AD-02-API-01](../../api/admin/AD-02-API-01-list-products.md) và [BU-01-API-01](../../api/buyer/BU-01-API-01-list-categories.md) |
| E02 | api  | Đổi từ khóa, bộ lọc, tab       | Ghi vào thanh địa chỉ, về trang 1, gọi AD-02-API-01                                                                                  |
| E07 | api  | Xác nhận ẩn, hoặc bấm Hiện lại | Gọi AD-02-API-06 hoặc AD-02-API-07. Thành công: báo, tải lại danh sách và số liệu                                                    |

## 9. API sử dụng

| API ID                                                                                                                                    | Dùng ở sự kiện | Trường gửi lên lấy từ đâu                                                        |
| ----------------------------------------------------------------------------------------------------------------------------------------- | -------------- | -------------------------------------------------------------------------------- |
| [AD-02-API-01](../../api/admin/AD-02-API-01-list-products.md) Danh sách                                                                   | E01, E02       | `keyword` ← I01, `category_id` ← I02, `page` ← I04, `tab` ← I31, `shop_id` ← I32 |
| [BU-01-API-01](../../api/buyer/BU-01-API-01-list-categories.md) Cây danh mục                                                              | E01            | Không gửi gì                                                                     |
| [AD-02-API-06](../../api/admin/AD-02-API-06-hide-product.md), [AD-02-API-07](../../api/admin/AD-02-API-07-unhide-product.md) Ẩn, hiện lại | E07            | `id` của dòng                                                                    |
| [AD-02-API-08](../../api/admin/AD-02-API-08-product-summary.md) Số liệu                                                                   | E01, E07       | Không gửi gì                                                                     |
| [AD-04-API-01](../../api/admin/AD-04-API-01-list-shops.md) Lựa chọn cho I32                                                               | E01            | `per_page=100`                                                                   |

## 10. Thông báo

| Message key                          | Nội dung                             | Hiện ở đâu    |
| ------------------------------------ | ------------------------------------ | ------------- |
| `product.hide_confirm`               | Ẩn "{{name}}"?                       | Hộp xác nhận  |
| `product.hidden`, `product.unhidden` | Đã ẩn sản phẩm; Sản phẩm đã hiện lại | Thông báo nổi |

## 11. Trạng thái và lỗi

| Tình huống        | Giao diện                                              |
| ----------------- | ------------------------------------------------------ |
| Đang tải          | Bảng hiện trạng thái tải, giữ dữ liệu cũ khi đổi trang |
| Không có dữ liệu  | "Không có sản phẩm nào"                                |
| Tải danh sách lỗi | Khung lỗi thay cho bảng, có nút Thử lại                |

## 12. Liên quan

- Quy tắc: [PRD-01 → PRD-05, PRD-14](../../business-rules/01-catalog.md)
- Test case: [Sản phẩm](../../../../testing/test-case/04-product.md)
- Task: M1-UI-03, M3-UI-04

## 13. Chưa chốt

| #   | Câu hỏi                       | Giả định đang dùng |
| --- | ----------------------------- | ------------------ |
| 1   | Chưa có ảnh, cột ảnh hiện gì? | Ảnh "chưa có hình" |
