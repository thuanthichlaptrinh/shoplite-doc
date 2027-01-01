# SE-04: Thêm, sửa sản phẩm

## 1. Thông tin màn hình

| Hạng mục   | Nội dung                         |
| ---------- | -------------------------------- |
| Screen ID  | SE-04                            |
| App        | seller                           |
| Đường dẫn  | `/products/new`, `/products/:id` |
| Người dùng | SELLER                           |
| Milestone  | M3                               |
| Trạng thái | Nháp                             |

## 2. Mục đích

Người bán nhập đủ thông tin một sản phẩm, xem trước, lưu nháp hoặc đăng bán ngay.

## 3. Điều kiện truy cập

Cần đăng nhập và đã mở shop. Chưa đăng nhập thì sang [SE-01](SE-01-login.md), chưa có shop thì sang [SE-02](SE-02-shop.md).

## 4. Di chuyển màn hình

| Từ                             | Hành động           | Tới                            |
| ------------------------------ | ------------------- | ------------------------------ |
| [SE-03](SE-03-product-list.md) | Thêm hoặc Sửa       | SE-04                          |
| SE-04                          | Lưu xong            | [SE-03](SE-03-product-list.md) |
| SE-04                          | Rời đi khi chưa lưu | Hỏi xác nhận                   |

## 5. Bố cục

![Thêm, sửa sản phẩm](../../../project-overview/images/SE-04.webp)

## 6. Thành phần

### Thông tin cơ bản

| ID  | Tên      | Loại               | Input | Bắt buộc     | Mặc định | Nguồn         | Mô tả                                                             |
| --- | -------- | ------------------ | ----- | ------------ | -------- | ------------- | ----------------------------------------------------------------- |
| I01 | Hình ảnh | Chọn nhiều ảnh     | Có    | Khi đăng bán | Trống    | `images`      | Tối đa 9 ảnh, 5 MB mỗi ảnh; kéo để đổi thứ tự, ảnh đầu là ảnh bìa |
| I02 | Tên      | Ô nhập             | Có    | Có           | Rỗng     | `name`        | Tối đa 200                                                        |
| I03 | Danh mục | Ô chọn có tìm kiếm | Có    | Có           | Trống    | `category_id` |                                                                   |
| I04 | Mô tả    | Ô nhiều dòng       | Có    | Không        | Rỗng     | `description` | Tối đa 5000                                                       |

### Thông tin bán hàng

| ID  | Tên                | Loại          | Input | Bắt buộc    | Mặc định | Nguồn         | Mô tả                                                                         |
| --- | ------------------ | ------------- | ----- | ----------- | -------- | ------------- | ----------------------------------------------------------------------------- |
| I10 | Có nhiều phân loại | Công tắc      | Có    | -           | Tắt      | -             | Tắt: chỉ hiện giá, kho, SKU. Khóa khi có biến thể đã bán                      |
| I11 | Tên nhóm phân loại | Ô nhập        | Có    | Khi bật I10 | Rỗng     | `option_name` | Tối đa 50                                                                     |
| I12 | Bảng phân loại     | Tới 50 dòng   | Có    | Có          | 1 dòng   | `variants[]`  | Tên, SKU, giá, kho, công tắc Bán, xóa dòng. Dòng đã có đơn thì không xóa được |
| I13 | Áp dụng cho tất cả | Hai ô số, nút | Có    | Không       | Trống    | -             | Điền nhanh giá và kho cho mọi dòng                                            |

### Cột phải và chân trang

| ID  | Tên                       | Loại           | Input | Bắt buộc | Mặc định | Nguồn | Mô tả                                        |
| --- | ------------------------- | -------------- | ----- | -------- | -------- | ----- | -------------------------------------------- |
| I20 | Xem trước                 | Thẻ sản phẩm   | -     | -        | -        | Form  | Đổi theo khi đang nhập                       |
| I21 | Để đăng bán cần có        | Danh sách kiểm | -     | -        | -        | Form  | Ảnh, tên, danh mục, giá; đánh dấu dần khi đủ |
| I22 | Lưu nháp, Lưu và đăng bán | Nút            | -     | -        | -        | -     | Đang đăng bán hoặc bị ẩn thì chỉ có nút Lưu  |

## 7. Validation

| ID  | Thành phần                               | Điều kiện                      | Message key                                                 |
| --- | ---------------------------------------- | ------------------------------ | ----------------------------------------------------------- |
| V01 | I02, I03, I11, tên và giá, kho từng dòng | Không để trống                 | `validation.required`                                       |
| V02 | Giá                                      | Từ 1                           | `validation.min_price`                                      |
| V03 | Tên phân loại, SKU                       | Không trùng trong bảng         | `validation.unique`                                         |
| V04 | I01                                      | Loại, dung lượng, số lượng ảnh | `product.image_bad_type`, `image_too_big`, `image_too_many` |
| V05 | I01                                      | Có ảnh khi bấm đăng bán        | `business.image_required`                                   |

## 8. Sự kiện

| ID  | Loại   | Khi nào                                     | Xử lý                                                                                                                                                        |
| --- | ------ | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| E01 | api    | Mở để sửa                                   | Gọi [SE-04-API-01](../../api/seller/SE-04-API-01-get-product.md) và [BU-01-API-01](../../api/buyer/BU-01-API-01-list-categories.md)                          |
| E02 | api    | Chọn ảnh                                    | Kiểm tra loại và dung lượng, gọi [SE-04-API-04](../../api/seller/SE-04-API-04-upload-image.md) cho từng ảnh, tối đa 3 ảnh cùng lúc, hiện tiến độ trên từng ô |
| E03 | api    | Lưu nháp, Lưu                               | Kiểm tra mục 7, gọi [SE-04-API-02](../../api/seller/SE-04-API-02-create-product.md) hoặc [SE-04-API-03](../../api/seller/SE-04-API-03-update-product.md)     |
| E04 | api    | Lưu và đăng bán                             | Như E03, rồi gọi [SE-03-API-03](../../api/seller/SE-03-API-03-publish-product.md). Lưu được mà đăng bán lỗi: bản nháp vẫn còn, ở lại màn này và nêu lý do    |
| E05 | screen | Rời đi khi đã sửa                           | Hộp xác nhận bỏ thay đổi                                                                                                                                     |
| E06 | api    | Bấm Ngừng bán hoặc xác nhận Xóa ở đầu trang | Gọi SE-03-API-04, hoặc SE-03-API-02 rồi về SE-03                                                                                                             |

## 9. API sử dụng

| API ID                                                                       | Dùng ở sự kiện | Trường gửi lên lấy từ đâu                                    |
| ---------------------------------------------------------------------------- | -------------- | ------------------------------------------------------------ |
| [SE-04-API-01](../../api/seller/SE-04-API-01-get-product.md) Chi tiết        | E01            | `id` trên URL                                                |
| [BU-01-API-01](../../api/buyer/BU-01-API-01-list-categories.md) Danh mục     | E01            | Không gửi gì                                                 |
| [SE-04-API-04](../../api/seller/SE-04-API-04-upload-image.md) Tải ảnh        | E02            | File                                                         |
| [SE-04-API-02](../../api/seller/SE-04-API-02-create-product.md) Thêm         | E03, E04       | I01 tới I12                                                  |
| [SE-04-API-03](../../api/seller/SE-04-API-03-update-product.md) Sửa          | E03, E04       | Như trên, thêm `lock_version`, và `stock_base` của từng dòng |
| [SE-03-API-03](../../api/seller/SE-03-API-03-publish-product.md) Đăng bán    | E04            | `id` vừa lưu                                                 |
| [SE-03-API-04](../../api/seller/SE-03-API-04-unpublish-product.md) Ngừng bán | E06            | `id`                                                         |
| [SE-03-API-02](../../api/seller/SE-03-API-02-delete-product.md) Xóa          | E06            | `id`, `lock_version`                                         |

## 10. Thông báo

| Message key                                                 | Nội dung                                      | Hiện ở đâu    |
| ----------------------------------------------------------- | --------------------------------------------- | ------------- |
| `product.draft_saved`, `product.saved`, `product.published` | Đã lưu bản nháp; Đã lưu sản phẩm; Đã đăng bán | Thông báo nổi |
| `product.leave_title`                                       | Bỏ các thay đổi chưa lưu?                     | Hộp xác nhận  |
| `business.variant_has_orders`                               | Phân loại đã có đơn, không xóa được           | Thông báo nổi |
| `business.stock_below_zero`                                 | Kho còn lại ít hơn số bạn muốn giảm           | Dưới ô kho    |

## 11. Trạng thái và lỗi

| Tình huống         | Giao diện                                     |
| ------------------ | --------------------------------------------- |
| Đang tải           | Khung tải                                     |
| Tải lỗi            | Khung lỗi, có nút Thử lại                     |
| 404                | Trang không tìm thấy                          |
| 422 có trường khớp | Lỗi dưới đúng ô, cuộn tới ô lỗi đầu tiên      |
| 409                | Thông báo nổi, giữ nguyên những gì đã nhập    |
| Tải một ảnh lỗi    | Chỉ ô ảnh đó báo lỗi, các ảnh khác giữ nguyên |

## 12. Liên quan

- Quy tắc: [PRD-10 → PRD-17](../../business-rules/01-catalog.md)
- Test case: TC-SHOP-005, TC-ORD-006
- Task: M3-UI-02

**Cần sửa khi nối API:**

- Ảnh đang là địa chỉ tạm của trình duyệt. Đổi sang tải lên thật, khóa nút Lưu khi còn ảnh đang tải.
- Gửi thêm `stock_base` cho từng dòng.

## 13. Chưa chốt

| #   | Câu hỏi                           | Giả định đang dùng                                 |
| --- | --------------------------------- | -------------------------------------------------- |
| 1   | Người bán có sửa kho ở đây không? | Có. Nếu duyệt màn kho SE-09 thì chuyển hẳn sang đó |
