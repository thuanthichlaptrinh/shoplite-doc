# BU-04: Chi tiết sản phẩm

## 1. Thông tin màn hình

| Hạng mục   | Nội dung             |
| ---------- | -------------------- |
| Screen ID  | BU-04                |
| App        | buyer                |
| Đường dẫn  | `/products/:id`      |
| Người dùng | Khách                |
| Milestone  | M3, bổ sung ở M4, M6 |
| Trạng thái | Nháp                 |

## 2. Mục đích

Người mua xem kỹ sản phẩm, chọn phân loại và số lượng, rồi thêm giỏ hoặc mua ngay.

## 3. Điều kiện truy cập

Không cần đăng nhập để xem. Thêm vào giỏ thì cần.

## 4. Di chuyển màn hình

| Từ                                               | Hành động         | Tới                                                |
| ------------------------------------------------ | ----------------- | -------------------------------------------------- |
| [BU-01](BU-01-home.md), [BU-13](BU-13-search.md) | Bấm một sản phẩm  | BU-04                                              |
| I05                                              | Mua ngay          | [BU-05](BU-05-cart.md), món này đã được chọn sẵn   |
| I05                                              | Chưa đăng nhập    | [BU-03](BU-03-login.md), xong quay lại và làm tiếp |
| I06                                              | Xem shop          | [BU-14](BU-14-shop.md), nếu được duyệt             |
| Nút Chat với shop                                | Bấm (M6, đề xuất) | [BU-18](BU-18-chat.md), kèm thẻ sản phẩm           |

## 5. Bố cục

![Chi tiết sản phẩm](../../../project-overview/images/BU-04.webp)

## 6. Thành phần

### Nội dung

| ID  | Tên                         | Loại                   | Input | Bắt buộc | Mặc định    | Nguồn                      | Mô tả                                                                       |
| --- | --------------------------- | ---------------------- | ----- | -------- | ----------- | -------------------------- | --------------------------------------------------------------------------- |
| I01 | Ảnh                         | Ảnh lớn và dải ảnh nhỏ | Có    | -        | Ảnh đầu     | `images`                   | Không có ảnh thì hiện hình "chưa có hình"                                   |
| I02 | Tên, giá                    | Chữ                    | -     | -        | -           | `name`, `variants[].price` | Chưa chọn phân loại thì hiện khoảng giá                                     |
| I03 | Phân loại                   | Nhóm nút               | Có    | Có       | Chưa chọn   | `variants[]`               | Hết hàng thì mờ, không bấm được. Chỉ có biến thể mặc định thì ẩn và tự chọn |
| I04 | Số lượng                    | Ô số có nút cộng trừ   | Có    | Có       | 1           | `stock`                    | 1 tới số nhỏ hơn giữa tồn kho và 99                                         |
| I05 | Thêm vào giỏ hàng, Mua ngay | Nút                    | -     | -        | -           | -                          | Khóa khi hết hàng hoặc đang gửi                                             |
| I06 | Shop                        | Thẻ                    | -     | -        | -           | `shop`                     | Tên, nơi gửi, số sản phẩm                                                   |
| I07 | Mô tả                       | Chữ                    | -     | -        | -           | `description`              | Giữ xuống dòng, không nhận HTML                                             |
| I08 | Đánh giá                    | Danh sách              | -     | -        | 10 đánh giá | BU-04-API-02               | **Từ M6.** Lọc theo số sao                                                  |
| I09 | Sản phẩm tương tự           | Lưới 6 thẻ             | -     | -        | -           | BU-01-API-02               | Cùng danh mục, bỏ sản phẩm đang xem                                         |

## 7. Validation

| ID  | Thành phần | Điều kiện                    | Message key            |
| --- | ---------- | ---------------------------- | ---------------------- |
| V01 | I03        | Phải chọn trước khi thêm giỏ | `product.choose_first` |

## 8. Sự kiện

| ID  | Loại   | Khi nào                | Xử lý                                                                                                                                                           |
| --- | ------ | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| E01 | api    | Mở màn hình            | Gọi [BU-04-API-01](../../api/buyer/BU-04-API-01-get-product.md); có kết quả thì gọi [BU-01-API-02](../../api/buyer/BU-01-API-02-list-products.md) theo danh mục |
| E02 | screen | Chọn phân loại         | Đổi giá, tồn kho; số lượng đang quá thì giảm theo                                                                                                               |
| E03 | api    | Thêm vào giỏ           | Kiểm tra mục 7, gọi [BU-05-API-02](../../api/buyer/BU-05-API-02-add-item.md), cập nhật số trên biểu tượng giỏ                                                   |
| E04 | api    | Mua ngay               | Như E03, rồi sang BU-05                                                                                                                                         |
| E05 | api    | Cuộn tới đánh giá (M6) | Gọi [BU-04-API-02](../../api/buyer/BU-04-API-02-list-reviews.md)                                                                                                |

## 9. API sử dụng

| API ID                                                                 | Dùng ở sự kiện | Trường gửi lên lấy từ đâu            |
| ---------------------------------------------------------------------- | -------------- | ------------------------------------ |
| [BU-04-API-01](../../api/buyer/BU-04-API-01-get-product.md) Chi tiết   | E01            | `id` trên URL                        |
| [BU-01-API-02](../../api/buyer/BU-01-API-02-list-products.md) Tương tự | E01            | `category_id`, `per_page=7`          |
| [BU-05-API-02](../../api/buyer/BU-05-API-02-add-item.md) Thêm giỏ      | E03, E04       | `variant_id` ← I03, `quantity` ← I04 |
| [BU-04-API-02](../../api/buyer/BU-04-API-02-list-reviews.md) Đánh giá  | E05            | `rating`, `page`                     |

## 10. Thông báo

| Message key                 | Nội dung                       | Hiện ở đâu    |
| --------------------------- | ------------------------------ | ------------- |
| `product.choose_first`      | Vui lòng chọn {{option}}       | Dưới nhóm nút |
| `product.added`             | Đã thêm vào giỏ hàng           | Thông báo nổi |
| `business.not_enough_stock` | Chỉ còn {{available}} sản phẩm | Thông báo nổi |

## 11. Trạng thái và lỗi

| Tình huống             | Giao diện                        |
| ---------------------- | -------------------------------- |
| Đang tải               | Khung tải                        |
| 404                    | Trang không tìm thấy             |
| Tải lỗi                | Khung lỗi, có nút Thử lại        |
| Hết hàng mọi phân loại | "Hết hàng", khóa hai nút         |
| 409 khi thêm giỏ       | Báo số còn lại, tải lại sản phẩm |

## 12. Liên quan

- Quy tắc: [PRD-14](../../business-rules/01-catalog.md), [PRD-19](../../business-rules/01-catalog.md), [CART-01 → CART-03](../../business-rules/04-ordering.md)
- Test case: TC-SHOP-004
- Task: M3-UI-03

**Cần sửa khi nối API:**

- Ẩn bảng thuộc tính, ảnh theo phân loại, số người theo dõi, nhãn giảm giá: chưa có dữ liệu.
- Ẩn số đã bán tới M4, điểm đánh giá tới M6.
- Giỏ hàng đang lưu trong trình duyệt. Đổi sang gọi API.

## 13. Chưa chốt

| #   | Câu hỏi  | Giả định đang dùng |
| --- | -------- | ------------------ |
| -   | Không có | -                  |
