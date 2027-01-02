# AD-04: Quản lý shop

## 1. Thông tin màn hình

| Hạng mục   | Nội dung                 |
| ---------- | ------------------------ |
| Screen ID  | AD-04                    |
| App        | admin                    |
| Đường dẫn  | `/shops`                 |
| Người dùng | Nhân viên có `shop.view` |
| Milestone  | M3                       |
| Trạng thái | Đã làm                   |

## 2. Mục đích

Admin tìm shop, xem tình hình bán, khóa hoặc mở lại.

## 3. Điều kiện truy cập

Cần đăng nhập và có quyền `shop.view`. Chưa đăng nhập thì sang [AD-03](AD-03-login.md).

## 4. Di chuyển màn hình

| Từ        | Hành động    | Tới                                              |
| --------- | ------------ | ------------------------------------------------ |
| Menu trái | Chọn "Shop"  | AD-04                                            |
| I05       | Xem sản phẩm | [AD-02](AD-02-product-list.md), đã lọc theo shop |

## 5. Bố cục

![Quản lý shop](../../../project-overview/images/AD-04.webp)

## 6. Thành phần

### Danh sách

| ID  | Tên                        | Loại          | Input | Bắt buộc | Mặc định     | Nguồn        | Mô tả                                                                                 |
| --- | -------------------------- | ------------- | ----- | -------- | ------------ | ------------ | ------------------------------------------------------------------------------------- |
| I01 | Số liệu                    | Thẻ           | -     | -        | -            | AD-04-API-04 | Doanh số 30 ngày; thanh tỷ lệ hoạt động, bị khóa                                      |
| I02 | Tab                        | Tab           | Có    | -        | Tất cả       | `status`     | Tất cả, Hoạt động, Bị khóa                                                            |
| I03 | Tìm kiếm                   | Ô tìm kiếm    | Có    | Không    | Rỗng         | `keyword`    | Theo tên shop                                                                         |
| I04 | Bảng                       | Bảng          | -     | -        | Mới mở trước | `data[]`     | Shop và nơi gửi, email chủ shop, sản phẩm, đơn hàng, doanh số, trạng thái kèm ngày mở |
| I05 | Xem sản phẩm, Khóa, Mở lại | Nút trên dòng | -     | -        | -            | `status`     | Khóa thì hỏi xác nhận, mở lại thì không                                               |

## 7. Validation

Không có ô nhập cần kiểm tra.

## 8. Sự kiện

| ID  | Loại | Khi nào                            | Xử lý                                                                                                                                                             |
| --- | ---- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| E01 | api  | Mở màn hình, đổi bộ lọc hoặc trang | Gọi [AD-04-API-01](../../api/admin/AD-04-API-01-list-shops.md) và [AD-04-API-04](../../api/admin/AD-04-API-04-shop-summary.md)                                    |
| E02 | api  | Xác nhận khóa, bấm mở lại          | Gọi [AD-04-API-02](../../api/admin/AD-04-API-02-suspend-shop.md) hoặc [AD-04-API-03](../../api/admin/AD-04-API-03-activate-shop.md), tải lại danh sách và số liệu |

## 9. API sử dụng

| API ID                                                                                                                      | Dùng ở sự kiện | Trường gửi lên lấy từ đâu |
| --------------------------------------------------------------------------------------------------------------------------- | -------------- | ------------------------- |
| [AD-04-API-01](../../api/admin/AD-04-API-01-list-shops.md) Danh sách                                                        | E01            | I02, I03, trang           |
| [AD-04-API-04](../../api/admin/AD-04-API-04-shop-summary.md) Số liệu                                                        | E01, E02       | Không gửi gì              |
| [AD-04-API-02](../../api/admin/AD-04-API-02-suspend-shop.md), [AD-04-API-03](../../api/admin/AD-04-API-03-activate-shop.md) | E02            | `id` của dòng             |

## 10. Thông báo

| Message key                        | Nội dung                                                                             | Hiện ở đâu    |
| ---------------------------------- | ------------------------------------------------------------------------------------ | ------------- |
| `shop.suspend_confirm`             | Khóa shop "{{name}}"? Sản phẩm sẽ không hiện với người mua, đơn đã có vẫn xử lý được | Hộp xác nhận  |
| `shop.suspended`, `shop.activated` | Đã khóa shop; Đã mở lại shop                                                         | Thông báo nổi |

## 11. Trạng thái và lỗi

| Tình huống | Giao diện                 |
| ---------- | ------------------------- |
| Đang tải   | Giữ dữ liệu cũ            |
| Tải lỗi    | Khung lỗi, có nút Thử lại |
| Rỗng       | "Không có shop nào"       |

## 12. Liên quan

- Quy tắc: [SHOP-04](../../business-rules/03-shop.md), [SHOP-05](../../business-rules/03-shop.md)
- Test case: TC-SHOP-004, TC-SHOP-007
- Task: M3-UI-04

## 13. Chưa chốt

| #   | Câu hỏi                          | Giả định đang dùng                                                             |
| --- | -------------------------------- | ------------------------------------------------------------------------------ |
| 1   | Cột sản phẩm, đơn hàng, doanh số | Là 0 tới M3-API-02 và M4. Nút Xem sản phẩm ẩn tới khi AD-02 lọc được theo shop |
