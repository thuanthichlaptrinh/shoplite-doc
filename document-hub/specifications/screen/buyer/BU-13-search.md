# BU-13: Tìm kiếm

## 1. Thông tin màn hình

| Hạng mục   | Nội dung                 |
| ---------- | ------------------------ |
| Screen ID  | BU-13                    |
| App        | buyer                    |
| Đường dẫn  | `/search`                |
| Người dùng | Khách                    |
| Milestone  | M1, bổ sung ở M3, M4, M6 |
| Trạng thái | Nháp                     |

## 2. Mục đích

Người mua tìm sản phẩm theo từ khóa, thu hẹp bằng bộ lọc và sắp xếp. Mọi lựa chọn nằm trên thanh địa chỉ, nên gửi link cho người khác hoặc bấm Quay lại đều ra đúng kết quả.

## 3. Điều kiện truy cập

Không cần đăng nhập.

## 4. Di chuyển màn hình

| Từ                         | Hành động                        | Tới                     |
| -------------------------- | -------------------------------- | ----------------------- |
| Ô tìm trên thanh đầu trang | Nhập từ khóa rồi Enter           | BU-13, bỏ các bộ lọc cũ |
| BU-01                      | Bấm danh mục, banner, "Xem thêm" | BU-13                   |
| I07                        | Bấm một sản phẩm                 | BU-04                   |

## 5. Bố cục

![Tìm kiếm](../../../project-overview/images/BU-13.webp)

Màn hình rộng: cột lọc đứng yên bên trái khi cuộn. Màn hình hẹp: cột lọc nằm trong ngăn kéo, mở bằng nút "Bộ lọc tìm kiếm".

## 6. Thành phần

### Nội dung

| ID  | Tên             | Loại                                   | Input | Bắt buộc | Mặc định         | Nguồn                    | Mô tả                                                                                            |
| --- | --------------- | -------------------------------------- | ----- | -------- | ---------------- | ------------------------ | ------------------------------------------------------------------------------------------------ |
| I01 | Ô tìm           | Ô tìm kiếm                             | Có    | Không    | Từ khóa hiện tại | `keyword`                | Nằm trên thanh đầu trang, tối đa 100 ký tự. Trống thì không làm gì                               |
| I02 | Danh mục        | Danh sách chọn một                     | Có    | Không    | Xem tất cả       | `category_id`            | Danh mục gốc; chọn thì gồm cả danh mục con                                                       |
| I03 | Khoảng giá      | Hai ô số, nút Áp dụng                  | Có    | Không    | Trống            | `min_price`, `max_price` | **Từ M3**                                                                                        |
| I04 | Đánh giá        | Danh sách chọn một                     | Có    | Không    | Trống            | `min_rating`             | **Từ M6.** 4, 3, 2 sao trở lên; bấm lại để bỏ                                                    |
| I05 | Xóa tất cả      | Nút                                    | -     | -        | -                | -                        | Bỏ mọi bộ lọc, giữ từ khóa và cách sắp xếp                                                       |
| I06 | Sắp xếp         | Nhóm nút, ô chọn                       | Có    | -        | Mới nhất         | `sort`                   | M1: Mới nhất, Giá thấp đến cao, Giá cao đến thấp. **Từ M4** thêm Phổ biến (mặc định) và Bán chạy |
| I07 | Kết quả         | Lưới thẻ sản phẩm                      | -     | -        | 20 mỗi trang     | `data[]`                 | Thẻ như [BU-01](BU-01-home.md#thẻ-sản-phẩm-dùng-chung-với-bu-13)                                 |
| I08 | Tiêu đề kết quả | Chữ                                    | -     | -        | -                | -                        | Chỉ hiện khi có từ khóa                                                                          |
| I09 | Phân trang      | Nút trước, sau ở trên; số trang ở dưới | Có    | -        | Trang 1          | `meta`                   | Số trang chỉ hiện khi có từ 2 trang                                                              |

## 7. Validation

| ID  | Thành phần    | Điều kiện                                                   | Message key |
| --- | ------------- | ----------------------------------------------------------- | ----------- |
| V01 | I03           | Chỉ nhận số nguyên từ 0. Nhập ngược thì tự đổi chỗ hai đầu  | -           |
| V02 | Thanh địa chỉ | Giá trị sai hoặc không hỗ trợ thì bỏ qua, không gửi lên API | -           |

## 8. Sự kiện

| ID  | Loại   | Khi nào                             | Xử lý                                                                                                                                                                            |
| --- | ------ | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| E01 | api    | Mở màn hình, hoặc thanh địa chỉ đổi | Đọc bộ lọc từ thanh địa chỉ, gọi [BU-01-API-02](../../api/buyer/BU-01-API-02-list-products.md). Lần đầu gọi thêm [BU-01-API-01](../../api/buyer/BU-01-API-01-list-categories.md) |
| E02 | screen | Đổi bộ lọc hoặc cách sắp xếp        | Ghi vào thanh địa chỉ, về trang 1, dẫn tới E01                                                                                                                                   |
| E03 | screen | Đổi trang                           | Ghi `page` vào thanh địa chỉ, dẫn tới E01                                                                                                                                        |
| E04 | screen | Chọn bộ lọc trong ngăn kéo          | Như E02, rồi đóng ngăn kéo                                                                                                                                                       |

## 9. API sử dụng

| API ID                                                                       | Dùng ở sự kiện | Trường gửi lên lấy từ đâu                                                                                                     |
| ---------------------------------------------------------------------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| [BU-01-API-02](../../api/buyer/BU-01-API-02-list-products.md) Tìm sản phẩm   | E01            | Từ thanh địa chỉ: `keyword`, `category_id`, `sort`, `page`; từ M3 `min_price`, `max_price`; từ M6 `min_rating`. `per_page=20` |
| [BU-01-API-01](../../api/buyer/BU-01-API-01-list-categories.md) Cây danh mục | E01            | Không gửi gì                                                                                                                  |

## 10. Thông báo

Không áp dụng.

## 11. Trạng thái và lỗi

| Tình huống                 | Giao diện                                                     |
| -------------------------- | ------------------------------------------------------------- |
| Đang tải lần đầu           | Khung xám giữ chỗ                                             |
| Đang đổi bộ lọc hoặc trang | Giữ kết quả cũ cho tới khi có kết quả mới                     |
| Không có kết quả           | "Không tìm thấy sản phẩm phù hợp", gợi ý thử từ khóa khác     |
| Tải lỗi                    | Khung lỗi thay cho lưới, có nút Thử lại. Bộ lọc vẫn dùng được |

## 12. Liên quan

- Quy tắc: [PRD-14, PRD-18, PRD-19](../../business-rules/01-catalog.md)
- Test case: [Sản phẩm](../../../../testing/test-case/04-product.md)
- Task: M1-API-08, M1-UI-04

**Cần sửa khi nối API**, vì giao diện đang hiện đủ bộ lọc của mọi milestone:

- Ẩn khoảng giá tới M3, đánh giá tới M6, Phổ biến và Bán chạy tới M4. Gửi các tham số này sớm hơn thì API trả 422.
- Đổi cách sắp xếp mặc định từ `popular` sang `newest`.
- `category_id=0` trên thanh địa chỉ đang được coi là hợp lệ. Phải bỏ qua.

## 13. Chưa chốt

| #   | Câu hỏi                                                   | Giả định đang dùng           |
| --- | --------------------------------------------------------- | ---------------------------- |
| 1   | Gõ không dấu có ra kết quả có dấu không, ví dụ "ao thun"? | Chưa, giống tìm kiếm ở AD-01 |
| 2   | Có cho lọc theo danh mục con ngay ở cột trái không?       | Chưa, chỉ danh mục gốc       |
