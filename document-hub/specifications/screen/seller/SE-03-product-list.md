# SE-03: Danh sách sản phẩm

## 1. Thông tin màn hình

| Hạng mục   | Nội dung    |
| ---------- | ----------- |
| Screen ID  | SE-03       |
| App        | seller      |
| Đường dẫn  | `/products` |
| Người dùng | SELLER      |
| Milestone  | M3          |
| Trạng thái | Nháp        |

## 2. Mục đích

Người bán tìm sản phẩm, xem tồn kho, đăng bán hoặc ngừng bán.

## 3. Điều kiện truy cập

Cần đăng nhập và đã mở shop. Chưa đăng nhập thì sang [SE-01](SE-01-login.md), chưa có shop thì sang [SE-02](SE-02-shop.md).

## 4. Di chuyển màn hình

| Từ                          | Hành động              | Tới                            |
| --------------------------- | ---------------------- | ------------------------------ |
| Menu trái                   | Chọn "Tất cả sản phẩm" | SE-03                          |
| [SE-07](SE-07-dashboard.md) | Bấm số ở thẻ Sản phẩm  | SE-03, đúng tab                |
| I01                         | Bấm "Thêm sản phẩm"    | [SE-04](SE-04-product-form.md) |
| I08                         | Bấm Sửa                | [SE-04](SE-04-product-form.md) |

## 5. Bố cục

![Danh sách sản phẩm](../../../project-overview/images/SE-03.webp)

## 6. Thành phần

### Danh sách

| ID  | Tên                               | Loại          | Input | Bắt buộc | Mặc định     | Nguồn         | Mô tả                                                                                                                  |
| --- | --------------------------------- | ------------- | ----- | -------- | ------------ | ------------- | ---------------------------------------------------------------------------------------------------------------------- |
| I01 | Thêm sản phẩm                     | Nút           | -     | -        | -            | -             |                                                                                                                        |
| I02 | Tình trạng tồn kho                | Thẻ số liệu   | -     | -        | -            | SE-03-API-06  | Giá trị tồn kho; thanh tỷ lệ đủ hàng, sắp hết, hết hàng                                                                |
| I03 | Tab                               | Tab           | Có    | -        | Tất cả       | `tab`         | Tất cả, Đang bán, Hết hàng, Nháp, Bị ẩn; kèm số lượng                                                                  |
| I04 | Tìm kiếm                          | Ô tìm kiếm    | Có    | Không    | Rỗng         | `keyword`     | Theo tên hoặc SKU                                                                                                      |
| I05 | Danh mục                          | Ô chọn        | Có    | Không    | Trống        | `category_id` |                                                                                                                        |
| I06 | Sắp xếp                           | Ô chọn        | Có    | -        | Mới cập nhật | `sort`        | Mới cập nhật, Tên A-Z, Bán chạy, Tồn kho thấp                                                                          |
| I07 | Bảng                              | Bảng          | -     | -        | 10 dòng      | `data[]`      | Sản phẩm, giá (một giá hoặc khoảng giá), kho, đã bán, trạng thái kèm ngày, thao tác. Mở rộng dòng để xem từng biến thể |
| I08 | Sửa, Đăng bán hoặc Ngừng bán, Xóa | Nút trên dòng | -     | -        | -            | `status`      | Chỉ Xóa phải xác nhận                                                                                                  |

## 7. Validation

Không có ô nhập cần kiểm tra.

## 8. Sự kiện

| ID  | Loại | Khi nào                         | Xử lý                                                                                                                                                                                                                                                                           |
| --- | ---- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| E01 | api  | Mở màn hình                     | Gọi [SE-03-API-01](../../api/seller/SE-03-API-01-list-products.md), [SE-03-API-05](../../api/seller/SE-03-API-05-product-summary.md), [SE-03-API-06](../../api/seller/SE-03-API-06-stock-overview.md), [BU-01-API-01](../../api/buyer/BU-01-API-01-list-categories.md) cùng lúc |
| E02 | api  | Đổi tab, bộ lọc, sắp xếp, trang | Ghi vào thanh địa chỉ, gọi SE-03-API-01. Trừ đổi trang, còn lại đều về trang 1                                                                                                                                                                                                  |
| E03 | api  | Bấm Đăng bán, Ngừng bán         | Gọi [SE-03-API-03](../../api/seller/SE-03-API-03-publish-product.md) hoặc [SE-03-API-04](../../api/seller/SE-03-API-04-unpublish-product.md), tải lại danh sách và số liệu                                                                                                      |
| E04 | api  | Xác nhận xóa                    | Gọi [SE-03-API-02](../../api/seller/SE-03-API-02-delete-product.md), tải lại như trên                                                                                                                                                                                           |

## 9. API sử dụng

| API ID                                                                                                                               | Dùng ở sự kiện | Trường gửi lên lấy từ đâu         |
| ------------------------------------------------------------------------------------------------------------------------------------ | -------------- | --------------------------------- |
| [SE-03-API-01](../../api/seller/SE-03-API-01-list-products.md) Danh sách                                                             | E01, E02       | I03, I04, I05, I06; `per_page=10` |
| [SE-03-API-05](../../api/seller/SE-03-API-05-product-summary.md) Số theo tab                                                         | E01, E03, E04  | Không gửi gì                      |
| [SE-03-API-06](../../api/seller/SE-03-API-06-stock-overview.md) Tồn kho                                                              | E01, E03, E04  | Không gửi gì                      |
| [BU-01-API-01](../../api/buyer/BU-01-API-01-list-categories.md) Danh mục                                                             | E01            | Không gửi gì                      |
| [SE-03-API-03](../../api/seller/SE-03-API-03-publish-product.md), [SE-03-API-04](../../api/seller/SE-03-API-04-unpublish-product.md) | E03            | `id` của dòng                     |
| [SE-03-API-02](../../api/seller/SE-03-API-02-delete-product.md) Xóa                                                                  | E04            | `id`, `lock_version` của dòng     |

## 10. Thông báo

| Message key                                | Nội dung                                      | Hiện ở đâu    |
| ------------------------------------------ | --------------------------------------------- | ------------- |
| `product.published`, `product.unpublished` | Đã đăng bán; Đã ngừng bán                     | Thông báo nổi |
| `product.delete_confirm`                   | Xóa "{{name}}"? Các đơn đã đặt vẫn giữ nguyên | Hộp xác nhận  |
| `product.deleted`                          | Đã xóa sản phẩm                               | Thông báo nổi |

## 11. Trạng thái và lỗi

| Tình huống          | Giao diện                           |
| ------------------- | ----------------------------------- |
| Đang tải            | Giữ dữ liệu cũ, bảng mờ đi          |
| Tải lỗi             | Khung lỗi, có nút Thử lại           |
| Rỗng                | "Chưa có sản phẩm nào ở mục này"    |
| Đăng bán bị từ chối | Thông báo nổi nêu điều còn thiếu    |
| Sản phẩm bị ẩn      | Nhãn "Bị ẩn", không có nút Đăng bán |

## 12. Liên quan

- Quy tắc: [PRD-10](../../business-rules/01-catalog.md), [PRD-14](../../business-rules/01-catalog.md), [PRD-15](../../business-rules/01-catalog.md)
- Test case: TC-SHOP-001
- Task: M3-UI-02

## 13. Chưa chốt

| #   | Câu hỏi  | Giả định đang dùng |
| --- | -------- | ------------------ |
| -   | Không có | -                  |
