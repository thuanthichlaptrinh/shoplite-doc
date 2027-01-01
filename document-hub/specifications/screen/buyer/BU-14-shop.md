# BU-14: Trang shop

## 1. Thông tin màn hình

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| Screen ID  | BU-14        |
| App        | buyer        |
| Đường dẫn  | `/shops/:id` |
| Người dùng | Khách        |
| Milestone  | M3, đề xuất  |
| Trạng thái | Nháp         |

## 2. Mục đích

Người mua xem shop là ai và đang bán gì.

## 3. Điều kiện truy cập

Không cần đăng nhập.

## 4. Di chuyển màn hình

| Từ                                                     | Hành động        | Tới                              |
| ------------------------------------------------------ | ---------------- | -------------------------------- |
| [BU-04](BU-04-product-detail.md)                       | Xem shop         | BU-14                            |
| [BU-05](BU-05-cart.md), [BU-08](BU-08-order-detail.md) | Bấm tên shop     | BU-14                            |
| I03                                                    | Bấm một sản phẩm | [BU-04](BU-04-product-detail.md) |

## 5. Bố cục

Chưa có giao diện.

Thẻ thông tin shop ở trên, thanh tìm và sắp xếp, rồi lưới sản phẩm.

## 6. Thành phần

### Nội dung

| ID  | Tên                     | Loại                              | Input | Bắt buộc | Mặc định     | Nguồn             | Mô tả                        |
| --- | ----------------------- | --------------------------------- | ----- | -------- | ------------ | ----------------- | ---------------------------- |
| I01 | Shop                    | Tên, nơi gửi, giới thiệu, ngày mở | -     | -        | -            | `data`            | Điểm đánh giá từ M6          |
| I02 | Tìm trong shop, sắp xếp | Ô tìm, nhóm nút                   | Có    | Không    | Mới nhất     | `keyword`, `sort` |                              |
| I03 | Sản phẩm                | Lưới thẻ                          | -     | -        | 20 mỗi trang | BU-01-API-02      | Như [BU-13](BU-13-search.md) |

## 7. Validation

Không có ô nhập.

## 8. Sự kiện

| ID  | Loại | Khi nào                 | Xử lý                                                                                                                                  |
| --- | ---- | ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| E01 | api  | Mở màn hình             | Gọi [BU-14-API-01](../../api/buyer/BU-14-API-01-get-shop.md) và [BU-01-API-02](../../api/buyer/BU-01-API-02-list-products.md) cùng lúc |
| E02 | api  | Tìm, sắp xếp, đổi trang | Ghi vào thanh địa chỉ, gọi BU-01-API-02                                                                                                |

## 9. API sử dụng

| API ID                                                                 | Dùng ở sự kiện | Trường gửi lên lấy từ đâu |
| ---------------------------------------------------------------------- | -------------- | ------------------------- |
| [BU-14-API-01](../../api/buyer/BU-14-API-01-get-shop.md) Shop          | E01            | `id` trên URL             |
| [BU-01-API-02](../../api/buyer/BU-01-API-02-list-products.md) Sản phẩm | E01, E02       | `shop_id`, I02, trang     |

## 10. Thông báo

Không áp dụng.

## 11. Trạng thái và lỗi

| Tình huống       | Giao diện                                    |
| ---------------- | -------------------------------------------- |
| 404              | Trang không tìm thấy, kể cả khi shop bị khóa |
| Tải lỗi          | Khung lỗi, có nút Thử lại                    |
| Chưa có sản phẩm | "Shop chưa đăng bán sản phẩm nào"            |

## 12. Liên quan

- Quy tắc: [SHOP-05](../../business-rules/03-shop.md), [PRD-14](../../business-rules/01-catalog.md)
- Task: chưa có, thêm khi màn được duyệt

## 13. Chưa chốt

| #   | Câu hỏi  | Giả định đang dùng |
| --- | -------- | ------------------ |
| -   | Không có | -                  |
