# AD-02: Quản lý sản phẩm

## 1. Thông tin màn hình

| Hạng mục   | Nội dung                    |
| ---------- | --------------------------- |
| Screen ID  | AD-02                       |
| App        | admin                       |
| Đường dẫn  | `/products`                 |
| Người dùng | Nhân viên có `product.view` |
| Milestone  | M1, M3                      |
| Trạng thái | Nháp                        |

## 2. Mục đích

Admin xem và tìm mọi sản phẩm trên sàn. Việc admin làm được khác nhau theo milestone:

- **M1:** chưa có người bán, nên admin tự thêm, sửa, xóa sản phẩm.
- **M3:** người bán tự quản lý sản phẩm. Admin chỉ xem, ẩn và cho hiện lại; nút thêm, sửa, xóa bị gỡ.

**Giao diện hiện có:** dùng API thật thì ra bản M1. Dùng dữ liệu mẫu thì hiện cả phần M1 lẫn phần M3, để xem trước.

## 3. Điều kiện truy cập

Cần đăng nhập và có quyền `product.view`. Thiếu `product.manage` thì ẩn nút thêm, sửa, xóa. Thiếu `product.moderate` thì ẩn nút ẩn, hiện lại.

## 4. Di chuyển màn hình

| Từ                         | Hành động                           | Tới                     |
| -------------------------- | ----------------------------------- | ----------------------- |
| Menu trái                  | Chọn "Sản phẩm"                     | AD-02                   |
| AD-04                      | Chọn "Xem sản phẩm" ở một shop (M3) | AD-02, đã lọc theo shop |
| Ô tìm trên thanh đầu trang | Chọn "Tìm trong sản phẩm"           | AD-02, đã có từ khóa    |

## 5. Bố cục

Chạy bằng dữ liệu mẫu, có cả phần M1 và M3:

![Quản lý sản phẩm](../../../project-overview/images/AD-02.webp)

Hộp thoại thêm, sửa:

![Form sản phẩm của admin](../../../project-overview/images/AD-02-form.webp)

- **Bản M1** (API thật): không có thẻ số liệu, tab, lọc theo shop và cột Shop, Đã bán, Trạng thái.
- **Bản M3**: gỡ nút Thêm sản phẩm, Sửa, Xóa.

## 6. Thành phần

### Danh sách

| ID  | Tên           | Loại               | Input | Bắt buộc | Mặc định           | Nguồn         | Mô tả                                                                                   |
| --- | ------------- | ------------------ | ----- | -------- | ------------------ | ------------- | --------------------------------------------------------------------------------------- |
| I01 | Tìm kiếm      | Ô tìm kiếm         | Có    | Không    | Rỗng               | `keyword`     | Tối đa 100 ký tự, bấm Enter hoặc nút tìm mới chạy. Từ M3 tìm cả theo tên shop           |
| I02 | Lọc danh mục  | Ô chọn có tìm kiếm | Có    | Không    | Trống              | `category_id` | Hiện cả cây; chọn danh mục cha thì gồm cả danh mục con                                  |
| I03 | Bảng sản phẩm | Bảng               | -     | -        | Mới cập nhật trước | `data[]`      | Cột: sản phẩm (ảnh, tên, danh mục), giá, kho, cập nhật, thao tác. Kho bằng 0 thì chữ đỏ |
| I04 | Phân trang    | Phân trang         | Có    | -        | Trang 1, 10 dòng   | `meta`        | Hiện tổng số                                                                            |

### Chỉ có ở M1: thêm, sửa, xóa

| ID  | Tên           | Loại               | Input | Bắt buộc | Mặc định | Nguồn         | Mô tả                                                                 |
| --- | ------------- | ------------------ | ----- | -------- | -------- | ------------- | --------------------------------------------------------------------- |
| I20 | Thêm sản phẩm | Nút                | -     | -        | -        | -             | Mở hộp thoại thêm                                                     |
| I21 | Sửa, Xóa      | Nút trên dòng      | -     | -        | -        | -             | Sửa mở hộp thoại; Xóa mở hộp xác nhận                                 |
| I22 | Tên           | Ô nhập             | Có    | Có       | Rỗng     | `name`        | Tối đa 200 ký tự                                                      |
| I23 | Slug          | Ô nhập             | Có    | Có       | Rỗng     | `slug`        | Tối đa 220 ký tự. Tự sinh từ tên khi thêm; sửa tên thì không đổi slug |
| I24 | Danh mục      | Ô chọn có tìm kiếm | Có    | Có       | Trống    | `category_id` | Hiện cả cây                                                           |
| I25 | Giá           | Ô số               | Có    | Có       | Trống    | `price`       | Số nguyên, đơn vị đồng                                                |
| I26 | Kho           | Ô số               | Có    | Có       | 0        | `stock`       | Số nguyên từ 0                                                        |
| I27 | Mô tả         | Ô nhiều dòng       | Có    | Không    | Rỗng     | `description` | Tối đa 5000 ký tự. Trống thì gửi `null`                               |

### Chỉ có từ M3: kiểm duyệt

| ID  | Tên          | Loại               | Input | Bắt buộc | Mặc định | Nguồn        | Mô tả                                               |
| --- | ------------ | ------------------ | ----- | -------- | -------- | ------------ | --------------------------------------------------- |
| I30 | Số liệu      | Thẻ                | -     | -        | -        | AD-02-API-08 | Số đang hiện; thanh tỷ lệ còn hàng, hết hàng, bị ẩn |
| I31 | Tab          | Tab                | Có    | -        | Tất cả   | `tab`        | Tất cả, Đang hiện, Bị ẩn, kèm số lượng              |
| I32 | Lọc shop     | Ô chọn có tìm kiếm | Có    | Không    | Trống    | `shop_id`    |                                                     |
| I33 | Cột thêm     | Bảng               | -     | -        | -        | `data[]`     | Shop, đã bán (M4), trạng thái kèm ngày cập nhật     |
| I34 | Ẩn, Hiện lại | Nút trên dòng      | -     | -        | -        | `is_hidden`  | Ẩn thì hỏi xác nhận, hiện lại thì không             |

## 7. Validation

| ID  | Thành phần              | Điều kiện                                     | Message key            |
| --- | ----------------------- | --------------------------------------------- | ---------------------- |
| V01 | I22, I23, I24, I25, I26 | Không để trống; tên không chỉ có khoảng trắng | `validation.required`  |
| V02 | I23                     | Chỉ chữ thường không dấu, số, gạch ngang      | `validation.format`    |
| V03 | I25                     | Từ 1 trở lên                                  | `validation.min_price` |
| V04 | I26                     | Từ 0 trở lên                                  | `validation.min`       |

## 8. Sự kiện

| ID  | Loại | Khi nào                             | Xử lý                                                                                                                                           |
| --- | ---- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| E01 | api  | Mở màn hình, đổi trang              | Gọi [AD-02-API-01](../../api/admin/AD-02-API-01-list-products.md) và [BU-01-API-01](../../api/buyer/BU-01-API-01-list-categories.md)            |
| E02 | api  | Đổi từ khóa, bộ lọc, tab            | Ghi vào thanh địa chỉ, về trang 1, gọi AD-02-API-01                                                                                             |
| E03 | api  | Bấm Sửa (M1)                        | Gọi [AD-02-API-02](../../api/admin/AD-02-API-02-get-product.md) lấy mô tả và `lock_version` mới nhất, rồi mở hộp thoại                          |
| E04 | api  | Bấm Lưu khi thêm (M1)               | Kiểm tra mục 7, gọi [AD-02-API-03](../../api/admin/AD-02-API-03-create-product.md). Thành công: báo, đóng hộp thoại, tải lại danh sách          |
| E05 | api  | Bấm Lưu khi sửa (M1)                | Kiểm tra mục 7, gọi [AD-02-API-04](../../api/admin/AD-02-API-04-update-product.md) với `lock_version` **lúc mở hộp thoại**. Thành công: như E04 |
| E06 | api  | Xác nhận xóa (M1)                   | Gọi [AD-02-API-05](../../api/admin/AD-02-API-05-delete-product.md). Thành công: báo, tải lại danh sách                                          |
| E07 | api  | Xác nhận ẩn, hoặc bấm Hiện lại (M3) | Gọi AD-02-API-06 hoặc AD-02-API-07. Thành công: báo, tải lại danh sách và số liệu                                                               |

## 9. API sử dụng

| API ID                                                                                                                                         | Dùng ở sự kiện | Trường gửi lên lấy từ đâu                                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------- | -------------------------------------------------------------------------------------- |
| [AD-02-API-01](../../api/admin/AD-02-API-01-list-products.md) Danh sách                                                                        | E01, E02       | `keyword` ← I01, `category_id` ← I02, `page` ← I04; từ M3 `tab` ← I31, `shop_id` ← I32 |
| [BU-01-API-01](../../api/buyer/BU-01-API-01-list-categories.md) Cây danh mục                                                                   | E01            | Không gửi gì                                                                           |
| [AD-02-API-02](../../api/admin/AD-02-API-02-get-product.md) Chi tiết                                                                           | E03            | `id` của dòng                                                                          |
| [AD-02-API-03](../../api/admin/AD-02-API-03-create-product.md) Thêm                                                                            | E04            | I22 tới I27                                                                            |
| [AD-02-API-04](../../api/admin/AD-02-API-04-update-product.md) Sửa                                                                             | E05            | Như trên, thêm `lock_version` nhận ở E03                                               |
| [AD-02-API-05](../../api/admin/AD-02-API-05-delete-product.md) Xóa                                                                             | E06            | `id`, `lock_version` của dòng                                                          |
| [AD-02-API-06](../../api/admin/AD-02-API-06-hide-product.md), [AD-02-API-07](../../api/admin/AD-02-API-07-unhide-product.md) Ẩn, hiện lại (M3) | E07            | `id` của dòng                                                                          |
| [AD-02-API-08](../../api/admin/AD-02-API-08-product-summary.md) Số liệu (M3)                                                                   | E01, E07       | Không gửi gì                                                                           |
| [AD-04-API-01](../../api/admin/AD-04-API-01-list-shops.md) Lựa chọn cho I32 (M3)                                                               | E01            | `per_page=100`                                                                         |

## 10. Thông báo

| Message key                          | Nội dung                             | Hiện ở đâu         |
| ------------------------------------ | ------------------------------------ | ------------------ |
| `product.created_success`            | Đã thêm sản phẩm                     | Thông báo nổi      |
| `product.updated_success`            | Đã lưu sản phẩm                      | Thông báo nổi      |
| `product.deleted_success`            | Đã xóa sản phẩm                      | Thông báo nổi      |
| `product.delete_confirm`             | Xóa sản phẩm "{{name}}"?             | Hộp xác nhận       |
| `product.hide_confirm`               | Ẩn "{{name}}"?                       | Hộp xác nhận (M3)  |
| `product.hidden`, `product.unhidden` | Đã ẩn sản phẩm; Sản phẩm đã hiện lại | Thông báo nổi (M3) |
| `validation.min_price`               | Giá phải từ ₫1 trở lên               | Dưới ô giá         |
| `validation.min`                     | Giá trị quá nhỏ                      | Dưới ô             |
| `business.category_not_found`        | Danh mục không còn tồn tại           | Dưới ô danh mục    |

## 11. Trạng thái và lỗi

| Tình huống                | Giao diện                                                 |
| ------------------------- | --------------------------------------------------------- |
| Đang tải                  | Bảng hiện trạng thái tải, giữ dữ liệu cũ khi đổi trang    |
| Không có dữ liệu          | "Không có sản phẩm nào"                                   |
| Tải danh sách lỗi         | Khung lỗi thay cho bảng, có nút Thử lại                   |
| 404 khi mở sửa            | Thông báo nổi, không mở hộp thoại, tải lại danh sách      |
| 422 có trường khớp ô nhập | Lỗi hiện dưới ô, hộp thoại vẫn mở                         |
| 409 khi sửa               | Thông báo nổi, hộp thoại vẫn mở, danh sách tải lại ở dưới |

## 12. Liên quan

- Quy tắc: [PRD-01 → PRD-05, PRD-14](../../business-rules/01-catalog.md)
- Test case: [Sản phẩm](../../../../testing/test-case/04-product.md)
- Task: M1-UI-03

## 13. Chưa chốt

| #   | Câu hỏi                          | Giả định đang dùng |
| --- | -------------------------------- | ------------------ |
| 1   | M1 chưa có ảnh, cột ảnh hiện gì? | Ảnh "chưa có hình" |
