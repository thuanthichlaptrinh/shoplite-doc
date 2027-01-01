# Test case

Gom theo **nghiệp vụ ▸ luồng ▸ case**. Mỗi file là một nghiệp vụ, mỗi mục trong file là một luồng.

## Tiến độ

<!-- progress:start -->
<!-- prettier-ignore-start -->

### Theo nghiệp vụ

| Nghiệp vụ | Số case | Đạt | NG | Pending | Chưa chạy |
| --- | --: | --: | --: | --: | --: |
| [0. Luồng xuyên suốt toàn hệ thống](00-end-to-end.md) | 1 | 0 | 0 | 0 | 1 |
| [1. Tài khoản, đăng nhập](01-account.md) | 5 | 0 | 0 | 0 | 5 |
| [2. Phân quyền, tách dữ liệu](02-permission.md) | 14 | 0 | 0 | 0 | 14 |
| [3. Danh mục](03-category.md) | 12 | 0 | 0 | 0 | 12 |
| [4. Sản phẩm](04-product.md) | 7 | 0 | 0 | 0 | 7 |
| [5. Shop](05-shop.md) | 1 | 0 | 0 | 0 | 1 |
| [6. Giỏ hàng, đặt hàng](06-checkout.md) | 7 | 0 | 0 | 0 | 7 |
| [7. Xử lý đơn hàng](07-order.md) | 3 | 0 | 0 | 0 | 3 |
| [8. Giao diện chung](08-ui.md) | 1 | 0 | 0 | 0 | 1 |
| [9. Chờ: chức năng chưa có trong MVP](09-waiting.md) | 0 | 0 | 0 | 0 | 0 |
| **Tổng** | **51** | **0** | **0** | **0** | **51** |

### Theo luồng

| Mã | Luồng | Milestone | Số case | Đạt | NG | Pending | Chưa chạy |
| --- | --- | --- | --: | --: | --: | --: | --: |
| [0.1](00-end-to-end.md) | Đăng bán → mua COD → xác nhận → giao → nhận | M4 | 1 | 0 | 0 | 0 | 1 |
| [1.1](01-account.md) | Đăng ký → đăng nhập | M2 | 3 | 0 | 0 | 0 | 3 |
| [1.2](01-account.md) | Hết hạn phiên → làm mới → đăng xuất | M2 | 2 | 0 | 0 | 0 | 2 |
| [2.1](02-permission.md) | Chặn theo vai trò | M2 | 1 | 0 | 0 | 0 | 1 |
| [2.2](02-permission.md) | Shop này không đụng được dữ liệu shop kia | M3 | 1 | 0 | 0 | 0 | 1 |
| [2.3](02-permission.md) | Người mua này không đụng được đơn người kia | M4 | 1 | 0 | 0 | 0 | 1 |
| [2.4](02-permission.md) | Tạo nhân viên, khóa, đổi role | M2 | 6 | 0 | 0 | 0 | 6 |
| [2.5](02-permission.md) | Tạo role, chọn quyền | M2 | 5 | 0 | 0 | 0 | 5 |
| [3.1](03-category.md) | Xem, tìm, chuyển trang | M1 | 2 | 0 | 0 | 0 | 2 |
| [3.2](03-category.md) | Thêm danh mục | M1 | 3 | 0 | 0 | 0 | 3 |
| [3.3](03-category.md) | Sửa, chuyển danh mục cha | M1 | 4 | 0 | 0 | 0 | 4 |
| [3.4](03-category.md) | Xóa danh mục | M1 | 3 | 0 | 0 | 0 | 3 |
| [4.1](04-product.md) | Admin thêm, sửa, xóa sản phẩm | M1 | 3 | 0 | 0 | 0 | 3 |
| [4.2](04-product.md) | Chuyển dữ liệu sang biến thể | M3 | 1 | 0 | 0 | 0 | 1 |
| [4.3](04-product.md) | Người bán thêm sản phẩm, ảnh → đăng bán | M3 | 1 | 0 | 0 | 0 | 1 |
| [4.4](04-product.md) | Người mua tìm, lọc, xem chi tiết | M3 | 2 | 0 | 0 | 0 | 2 |
| [5.1](05-shop.md) | Mở shop → sửa thông tin | M3 | 1 | 0 | 0 | 0 | 1 |
| [5.2](05-shop.md) | Admin khóa → mở lại shop | M3 | 0 | 0 | 0 | 0 | 0 |
| [6.1](06-checkout.md) | Thêm vào giỏ → đổi số lượng → bỏ món | M4 | 0 | 0 | 0 | 0 | 0 |
| [6.2](06-checkout.md) | Đặt hàng → tách đơn theo shop → số tiền đúng | M4 | 3 | 0 | 0 | 0 | 3 |
| [6.3](06-checkout.md) | Hết hàng, nhiều người mua cùng lúc | M4 | 3 | 0 | 0 | 0 | 3 |
| [6.4](06-checkout.md) | Gửi lại yêu cầu đặt hàng | M4 | 1 | 0 | 0 | 0 | 1 |
| [7.1](07-order.md) | Xác nhận → giao → nhận theo trạng thái | M4 | 1 | 0 | 0 | 0 | 1 |
| [7.2](07-order.md) | Hủy đơn → trả hàng về kho | M4 | 2 | 0 | 0 | 0 | 2 |
| [8.1](08-ui.md) | Mất kết nối, lỗi tải → thử lại | M1 | 1 | 0 | 0 | 0 | 1 |
| [9.1](09-waiting.md) | Thanh toán online → webhook → đơn chờ xác nhận | M5 | 0 | 0 | 0 | 0 | 0 |
| [9.2](09-waiting.md) | Quá hạn thanh toán → tự hủy → trả hàng về kho | M5 | 0 | 0 | 0 | 0 | 0 |
| [9.3](09-waiting.md) | Đánh giá sau khi nhận hàng | M6 | 0 | 0 | 0 | 0 | 0 |
| [9.4](09-waiting.md) | Dùng voucher → tính tiền → trả lượt khi hủy | M6 | 0 | 0 | 0 | 0 | 0 |
| [9.5](09-waiting.md) | Đơn đổi trạng thái → thông báo | M6 | 0 | 0 | 0 | 0 | 0 |
| [9.6](09-waiting.md) | Flash sale → giới hạn số lượng | M7 | 0 | 0 | 0 | 0 | 0 |

<!-- prettier-ignore-end -->
<!-- progress:end -->

## Cách test

| Bước | Việc                                                                                          |
| ---- | --------------------------------------------------------------------------------------------- |
| 1    | Chuẩn bị theo bảng [Đọc trước](#đọc-trước)                                                    |
| 2    | Chọn một luồng, làm theo cột "Các bước", so với "Kết quả mong đợi", chạy từ trên xuống        |
| 3    | Ghi `OK`, `NG` hoặc `Pending` vào cột "Kết quả"                                               |
| 4    | Gặp `NG`: ghi kết quả thật vào "Ghi chú" và thêm vào [danh sách bug](../bug-list/bug-list.md) |
| 5    | Chạy `node testing/progress.mjs` ở gốc `shoplite-doc` để cập nhật hai bảng tiến độ            |

## Đọc trước

| Mục           | Nội dung                                                                                                                                                   |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Trình duyệt   | Chrome                                                                                                                                                     |
| Chạy hệ thống | Theo README của [`shoplite-api`](https://github.com/thuanthichlaptrinh/shoplite-api) và [`shoplite-ui`](https://github.com/thuanthichlaptrinh/shoplite-ui) |
| App admin     | http://localhost:5274                                                                                                                                      |
| Dữ liệu mẫu   | `pnpm db:seed` trong `shoplite-api`: Điện tử (Điện thoại, Laptop), Thời trang (Áo, Giày), Nhà cửa                                                          |
| Tài khoản     | Chưa có, thêm ở M2                                                                                                                                         |

## Cách ghi từng cột

| Cột              | Ghi gì                                                                            |
| ---------------- | --------------------------------------------------------------------------------- |
| Tên              | `TC-<MÃ>-001 · việc được kiểm tra`. Chuyển case sang luồng khác thì giữ nguyên mã |
| Ưu tiên          | `A`: hỏng là không phát hành được. `B`: còn lại                                   |
| Điều kiện        | Dữ liệu phải có sẵn                                                               |
| Các bước         | Đánh số, nối thao tác bằng `→`, xuống dòng bằng `<br>`                            |
| Kết quả mong đợi | Theo số bước: `Bước 2: ...`. Ghi đúng câu thông báo                               |
| Nguồn            | Mã quy tắc, mã màn hình hoặc mã API                                               |
| Kết quả          | `OK`, `NG`, `Pending`; `NG -> OK` khi đã sửa và chạy lại đạt; trống là chưa chạy  |
| Bug              | Mã bug của lần `NG`                                                               |
| Ghi chú          | Có test tự động chưa, kết quả thật khi `NG`, lý do `Pending`                      |

Case còn trống "Điều kiện" và "Các bước" thì viết khi spec màn hình đã chốt. Nghiệp vụ mới thì chép [mẫu](../../document-hub/templates/test-case.md).
