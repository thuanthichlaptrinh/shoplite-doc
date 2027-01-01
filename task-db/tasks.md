# Danh sách task

Nơi duy nhất ghi trạng thái. `[ ]` chưa làm, `[~]` đang làm, `[x]` xong. Làm lần lượt từ trên xuống; trong một milestone, làm API trước rồi tới UI dùng nó.

Mã: `API` ở [`shoplite-api`](https://github.com/thuanthichlaptrinh/shoplite-api), `UI` ở [`shoplite-ui`](https://github.com/thuanthichlaptrinh/shoplite-ui), `QA` là kiểm thử, `OPS` là hạ tầng. Cột quy tắc dẫn tới [đặc tả](../document-hub/specifications/README.md).

**Việc tiếp theo: nối giao diện M1, M2 (M1-UI-03 tới M2-UI-05), rồi M3-API-01.**

## M1: Nền tảng

|     | Mã        | Việc                                                                    | Quy tắc         |
| --- | --------- | ----------------------------------------------------------------------- | --------------- |
| [x] | M1-API-01 | Khởi tạo NestJS, Docker Compose, Swagger, định dạng lỗi                 |                 |
| [x] | M1-API-02 | CRUD danh mục, làm mẫu                                                  | CAT-01 → CAT-05 |
| [x] | M1-UI-01  | Khởi tạo monorepo và app admin                                          |                 |
| [x] | M1-UI-02  | AD-01 Quản lý danh mục                                                  | CAT-01 → CAT-05 |
| [x] | M1-API-03 | Thiết kế bảng `mst_product`, migration, seed                            | PRD-01 → PRD-04 |
| [x] | M1-API-04 | Entity `Product`, port và use case, kèm unit test                       | PRD-01 → PRD-04 |
| [x] | M1-API-05 | Repository Prisma và API `/admin/products`                              | PRD-01, PRD-02  |
| [x] | M1-API-06 | Xử lý các trường hợp về giá                                             | PRD-03          |
| [x] | M1-API-07 | Xử lý xóa danh mục còn sản phẩm                                         | PRD-05          |
| [x] | M1-API-08 | API công khai `/buyer/categories`, `/buyer/products`                    |                 |
| [ ] | M1-UI-03  | AD-02 Quản lý sản phẩm                                                  | PRD-01 → PRD-04 |
| [~] | M1-UI-04  | App buyer, BU-01 Trang chủ, BU-13 Tìm kiếm. Giao diện xong, chờ nối API |                 |

## M2: Đăng nhập và phân quyền

|     | Mã        | Việc                                                                                        | Quy tắc                   |
| --- | --------- | ------------------------------------------------------------------------------------------- | ------------------------- |
| [x] | M2-API-01 | Bảng `mst_user`, `tmp_refresh_token`, seed admin                                            | AUTH-02, AUTH-11          |
| [x] | M2-API-02 | Đăng ký, đăng nhập                                                                          | AUTH-01 → AUTH-05         |
| [x] | M2-API-03 | Làm mới token, phát hiện dùng lại, đăng xuất                                                | AUTH-06 → AUTH-08         |
| [x] | M2-API-04 | Guard đăng nhập, `@RequirePermission()`, `@CurrentUser()`, khóa mọi API `/admin` theo quyền | AUTH-09, AUTH-10, ROLE-06 |
| [x] | M2-API-05 | Ghi `created_by`, `updated_by`                                                              |                           |
| [x] | M2-API-06 | Bảng role, quyền, `t_audit_log`; API role (AD-11)                                           | ROLE-01 → ROLE-06         |
| [x] | M2-API-07 | API người dùng (AD-09), đổi mật khẩu                                                        | USER-01 → USER-09         |
| [ ] | M2-UI-01  | Phiên đăng nhập dùng chung: giữ token, tự làm mới, chặn trang                               | AUTH-05 → AUTH-10         |
| [ ] | M2-UI-02  | AD-03 Đăng nhập admin                                                                       | AUTH-04                   |
| [ ] | M2-UI-03  | BU-02, BU-03 Đăng ký, đăng nhập người mua                                                   | AUTH-01 → AUTH-04         |
| [ ] | M2-UI-04  | AD-09 Người dùng; ẩn menu, nút theo quyền                                                   | USER-01 → USER-09         |
| [ ] | M2-UI-05  | AD-11 Role và quyền                                                                         | ROLE-01 → ROLE-06         |

## M3: Shop và sản phẩm đầy đủ

|     | Mã        | Việc                                                                                   | Quy tắc                    |
| --- | --------- | -------------------------------------------------------------------------------------- | -------------------------- |
| [ ] | M3-API-01 | Mở shop, sửa shop, khóa shop                                                           | SHOP-01 → SHOP-07          |
| [ ] | M3-API-02 | Thêm biến thể, migration chuyển dữ liệu sản phẩm cũ                                    | PRD-10 → PRD-13            |
| [ ] | M3-API-03 | API `/seller/products`, đăng bán, ngừng bán                                            | PRD-10 → PRD-17            |
| [ ] | M3-API-04 | Upload ảnh qua một port                                                                | PRD-15, PRD-16             |
| [ ] | M3-API-05 | Tìm kiếm, lọc, sắp xếp, index                                                          | PRD-14, PRD-18, PRD-19     |
| [ ] | M3-API-06 | Admin ẩn sản phẩm, gỡ API ghi ở `/admin/products`                                      | PRD-14                     |
| [~] | M3-UI-01  | App seller, SE-01 Đăng nhập, SE-02 Shop. Giao diện xong, chờ nối API                   | SHOP-01 → SHOP-03, SHOP-07 |
| [~] | M3-UI-02  | SE-03, SE-04 Sản phẩm, biến thể, ảnh. Giao diện xong, chờ nối API                      | PRD-10 → PRD-17            |
| [~] | M3-UI-03  | Bộ lọc ở BU-13, BU-04 Chi tiết sản phẩm. Giao diện xong, chờ nối API                   | PRD-18, PRD-19             |
| [~] | M3-UI-04  | AD-04 Quản lý shop, AD-02 dạng xem và ẩn, AD-05 Tổng quan. Giao diện xong, chờ nối API | SHOP-04, PRD-14            |

## M4: Giỏ hàng và đặt hàng (MVP)

|     | Mã        | Việc                                                                    | Quy tắc                 |
| --- | --------- | ----------------------------------------------------------------------- | ----------------------- |
| [ ] | M4-API-01 | Giỏ hàng                                                                | CART-01 → CART-05       |
| [ ] | M4-API-02 | Đặt hàng bản ngây thơ và script gửi 50 request                          | ORD-04                  |
| [ ] | M4-API-03 | Đặt hàng đúng: transaction, trừ kho, tách đơn                           | ORD-01 → ORD-08, ORD-13 |
| [ ] | M4-API-04 | `Idempotency-Key`                                                       | ORD-09                  |
| [ ] | M4-API-05 | Máy trạng thái đơn, lịch sử                                             | ORD-10, ORD-12, ORD-14  |
| [ ] | M4-API-06 | Hủy đơn, trả hàng về kho                                                | ORD-11                  |
| [ ] | M4-API-07 | API đơn cho người mua và người bán                                      | ORD-10                  |
| [~] | M4-UI-01  | BU-05 Giỏ hàng. Giao diện xong, giỏ đang lưu ở trình duyệt              | CART-01 → CART-05       |
| [ ] | M4-UI-02  | BU-06 Đặt hàng                                                          | ORD-01 → ORD-09         |
| [ ] | M4-UI-03  | BU-07, BU-08 Đơn của tôi                                                | ORD-10, ORD-11          |
| [~] | M4-UI-04  | SE-05, SE-06 Đơn của shop, SE-07 Tổng quan. Giao diện xong, chờ nối API | ORD-10 → ORD-12         |
| [ ] | M4-QA-01  | Chạy toàn bộ test case MVP                                              |                         |

## M5: Thanh toán và tác vụ nền

|     | Mã        | Việc                                        | Quy tắc                 |
| --- | --------- | ------------------------------------------- | ----------------------- |
| [ ] | M5-API-01 | Thêm Redis và BullMQ                        |                         |
| [ ] | M5-API-02 | Tạo thanh toán VNPay sandbox                | PAY-01, PAY-02          |
| [ ] | M5-API-03 | Webhook: chữ ký, số tiền, chống trùng       | PAY-03 → PAY-05, PAY-08 |
| [ ] | M5-API-04 | Tự hủy đơn quá hạn, hủy cả checkout         | PAY-06, PAY-07, PAY-09  |
| [ ] | M5-API-05 | Gửi email qua queue                         | PAY-10                  |
| [ ] | M5-API-06 | Cache danh mục                              |                         |
| [ ] | M5-UI-01  | Chọn cách thanh toán ở BU-06, BU-09 Kết quả | PAY-02, PAY-03          |

## M6: Tương tác

|     | Mã        | Việc                                 | Quy tắc          |
| --- | --------- | ------------------------------------ | ---------------- |
| [ ] | M6-API-01 | Đánh giá                             | REV-01, REV-02   |
| [ ] | M6-API-02 | Voucher                              | VOU-01 → VOU-03  |
| [ ] | M6-API-03 | Thông báo realtime                   | NOTI-01, NOTI-02 |
| [ ] | M6-UI-01  | BU-10 Đánh giá, nhập voucher ở BU-06 | REV-01, VOU-01   |
| [ ] | M6-UI-02  | BU-11 Thông báo                      | NOTI-01, NOTI-02 |

## M7: Flash sale và deploy

|     | Mã        | Việc                                              | Quy tắc       |
| --- | --------- | ------------------------------------------------- | ------------- |
| [ ] | M7-API-01 | Flash sale và load test                           | FS-01 → FS-04 |
| [ ] | M7-API-02 | Rate limit, gồm cả đăng nhập                      | FS-05         |
| [ ] | M7-API-03 | Log JSON có `trace_id`                            |               |
| [ ] | M7-UI-01  | BU-12 Flash sale                                  | FS-01, FS-04  |
| [ ] | M7-OPS-01 | GitHub Actions chạy `pnpm verify` và feature test |               |
| [ ] | M7-OPS-02 | Deploy API, database và frontend                  |               |
