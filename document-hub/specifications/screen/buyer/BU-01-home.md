# BU-01: Trang chủ

## 1. Thông tin màn hình

| Hạng mục   | Nội dung             |
| ---------- | -------------------- |
| Screen ID  | BU-01                |
| App        | buyer                |
| Đường dẫn  | `/`                  |
| Người dùng | Khách                |
| Milestone  | M1, bổ sung ở M4, M7 |
| Trạng thái | Nháp                 |

## 2. Mục đích

Trang đầu tiên người mua thấy: đi nhanh tới một danh mục, hoặc lướt các sản phẩm gợi ý.

## 3. Điều kiện truy cập

Không cần đăng nhập.

## 4. Di chuyển màn hình

| Từ               | Hành động        | Tới                                    |
| ---------------- | ---------------- | -------------------------------------- |
| Logo ở mọi trang | Bấm              | BU-01                                  |
| I01, I02         | Bấm banner       | BU-13, đã lọc theo danh mục của banner |
| I03              | Bấm một danh mục | BU-13, đã lọc theo danh mục            |
| I05              | Bấm một sản phẩm | BU-04                                  |
| I06              | Bấm "Xem thêm"   | BU-13                                  |

## 5. Bố cục

![Trang chủ](../../../project-overview/images/BU-01.webp)

## 6. Thành phần

### Nội dung

| ID  | Tên           | Loại              | Input | Bắt buộc | Mặc định    | Nguồn                     | Mô tả                                                                               |
| --- | ------------- | ----------------- | ----- | -------- | ----------- | ------------------------- | ----------------------------------------------------------------------------------- |
| I01 | Banner chính  | Ảnh trượt         | -     | -        | Banner 1    | -                         | 3 banner viết sẵn trong code, tự chuyển sau 5 giây, có nút trước và sau             |
| I02 | Banner phụ    | Liên kết          | -     | -        | -           | -                         | 2 banner viết sẵn trong code                                                        |
| I03 | Danh mục      | Lưới liên kết     | -     | -        | -           | `data[]` của BU-01-API-01 | Chỉ danh mục gốc; ảnh và tên                                                        |
| I04 | Flash sale    | Dải sản phẩm      | -     | -        | -           | BU-12-API-01              | **Từ M7.** Đếm ngược và sản phẩm của đợt đang chạy. Không có đợt nào thì ẩn cả khối |
| I05 | Gợi ý hôm nay | Lưới thẻ sản phẩm | -     | -        | 24 sản phẩm | `data[]` của BU-01-API-02 | M1 xếp theo mới nhất; từ M4 theo phổ biến                                           |
| I06 | Xem thêm      | Nút               | -     | -        | -           | -                         |                                                                                     |

### Thẻ sản phẩm (dùng chung với BU-13)

| ID  | Tên           | Loại      | Input | Bắt buộc | Mặc định           | Nguồn           | Mô tả                              |
| --- | ------------- | --------- | ----- | -------- | ------------------ | --------------- | ---------------------------------- |
| I10 | Ảnh           | Ảnh vuông | -     | -        | Ảnh "chưa có hình" | `image_url`     | M1 chưa có ảnh thật                |
| I11 | Tên           | Chữ       | -     | -        | -                  | `name`          | Tối đa 2 dòng, dài hơn thì cắt     |
| I12 | Giá           | Chữ       | -     | -        | -                  | `price`         | Dạng `₫3.590.000`                  |
| I13 | Nơi bán       | Chữ       | -     | -        | -                  | `shop_location` | **Từ M3**                          |
| I14 | Đã bán        | Chữ       | -     | -        | -                  | `sold_count`    | **Từ M4**                          |
| I15 | Điểm đánh giá | Sao và số | -     | -        | -                  | `rating`        | **Từ M6.** Chưa có đánh giá thì ẩn |

## 7. Validation

Không có ô nhập.

## 8. Sự kiện

| ID  | Loại   | Khi nào          | Xử lý                                                                                                                                         |
| --- | ------ | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| E01 | api    | Mở màn hình      | Gọi [BU-01-API-01](../../api/buyer/BU-01-API-01-list-categories.md) và [BU-01-API-02](../../api/buyer/BU-01-API-02-list-products.md) cùng lúc |
| E02 | screen | Bấm một liên kết | Chuyển trang theo mục 4                                                                                                                       |

## 9. API sử dụng

| API ID                                                                        | Dùng ở sự kiện | Trường gửi lên lấy từ đâu    |
| ----------------------------------------------------------------------------- | -------------- | ---------------------------- |
| [BU-01-API-01](../../api/buyer/BU-01-API-01-list-categories.md) Cây danh mục  | E01            | Không gửi gì                 |
| [BU-01-API-02](../../api/buyer/BU-01-API-02-list-products.md) Sản phẩm        | E01            | `per_page=24`, `sort=newest` |
| [BU-12-API-01](../../api/buyer/BU-12-API-01-current-flash-sale.md) Flash sale | E01            | **Từ M7.** Không gửi gì      |

## 10. Thông báo

Không áp dụng.

## 11. Trạng thái và lỗi

| Tình huống       | Giao diện                                                               |
| ---------------- | ----------------------------------------------------------------------- |
| Đang tải         | Khung xám giữ chỗ, trang không nhảy khi có dữ liệu                      |
| Tải sản phẩm lỗi | Khung lỗi trong khối gợi ý, có nút Thử lại. Các khối khác vẫn dùng được |
| Tải danh mục lỗi | Khối danh mục trống, banner vẫn bấm được                                |
| Chưa có sản phẩm | "Chưa có sản phẩm nào"                                                  |

## 12. Liên quan

- Quy tắc: [PRD-14, PRD-18, PRD-19](../../business-rules/01-catalog.md)
- Test case: [Sản phẩm](../../../../testing/test-case/04-product.md)
- Task: M1-API-08, M1-UI-04

**Khi dùng API thật**, phần chưa có dữ liệu được ẩn (`app/config/features.ts` của app người mua):

- Khối flash sale ẩn tới M7.
- Thẻ sản phẩm chỉ hiện nơi bán, đã bán, điểm đánh giá, nhãn giảm giá khi API có trả về.
- Banner tìm danh mục theo `slug`. Không có danh mục nào khớp thì banner chính dẫn tới trang tìm kiếm, banner phụ ẩn.
- Bấm vào sản phẩm ra thông báo trang chi tiết đang được xây dựng, tới khi có [BU-04-API-01](../../api/buyer/BU-04-API-01-get-product.md) ở M3.

## 13. Chưa chốt

| #   | Câu hỏi                                                | Giả định đang dùng                                                    |
| --- | ------------------------------------------------------ | --------------------------------------------------------------------- |
| 1   | Ảnh danh mục lấy từ đâu? Bảng danh mục chưa có cột ảnh | Frontend dùng ảnh có sẵn theo `slug`, không có thì ảnh "chưa có hình" |
| 2   | Banner có cần quản lý được từ admin không?             | Không, viết sẵn trong code                                            |
