# Kết quả hiện tại

Cập nhật 2027-01-02. Web đang trông thế nào, màn nào xem được, phần nào còn thiếu.

## Tóm tắt

| Phần                | Tình trạng                           | Chi tiết                                                                                                                                                                                                                       |
| ------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Giao diện           | **20 / 27 màn**                      | Đủ xem cả ba app                                                                                                                                                                                                               |
| Backend             | **Xong M1, M2, một phần M3, 41 API** | Danh mục, sản phẩm, đăng nhập, người dùng, role và quyền, shop, biến thể. Người bán đăng sản phẩm, ảnh, đơn hàng chưa có                                                                                                       |
| Nối hai bên         | **12 màn**                           | Đăng nhập, người dùng, role, danh mục, sản phẩm, shop của admin; đăng nhập, mở shop, hồ sơ shop của người bán; đăng ký, đăng nhập, trang chủ, tìm kiếm của người mua. Các màn này chỉ chạy bằng API, dữ liệu để xem nằm ở seed |
| Dữ liệu giữa ba app | **Chung một phần**                   | Khóa shop hoặc ẩn sản phẩm ở admin thì trang người mua đổi ngay. App người bán chưa sửa được sản phẩm thật                                                                                                                     |
| Ngôn ngữ            | Tiếng Việt, tiếng Anh                | Đổi không cần tải lại trang                                                                                                                                                                                                    |

## Xem web

Bật `shoplite-api` trước bằng `make init` (lần đầu) hoặc `make up`. Rồi chạy trong `shoplite-ui`:

| App       | Lệnh              | Địa chỉ               | Vào bằng                                                                                    |
| --------- | ----------------- | --------------------- | ------------------------------------------------------------------------------------------- |
| Người mua | `pnpm dev:buyer`  | http://localhost:5276 | Không cần đăng nhập; đăng ký được                                                           |
| Người bán | `pnpm dev:seller` | http://localhost:5275 | `chushop@example.test` đã có shop, `nguoimua@example.test` chưa có                          |
| Quản trị  | `pnpm dev:admin`  | http://localhost:5274 | Tài khoản do seed tạo, xem [README](https://github.com/thuanthichlaptrinh/shoplite-ui#chạy) |

## Người mua

### BU-01 Trang chủ

![Trang chủ](images/BU-01.webp)

### BU-13 Tìm kiếm

![Tìm kiếm](images/BU-13.webp)

### BU-04 Chi tiết sản phẩm

![Chi tiết sản phẩm](images/BU-04.webp)

### BU-05 Giỏ hàng

![Giỏ hàng](images/BU-05.webp)

### BU-02 Đăng ký

![Đăng ký](images/BU-02.webp)

### BU-03 Đăng nhập

![Đăng nhập người mua](images/BU-03.webp)

Trang chủ và tìm kiếm chỉ hiện phần API đã có. Chi tiết sản phẩm và giỏ hàng đã có giao diện nhưng **chờ API ở M3, M4**: bấm vào sản phẩm ra thông báo đang xây dựng. Hai ảnh BU-04, BU-05 chụp lúc còn dữ liệu mẫu.

**Còn thiếu:** đặt hàng, đơn của tôi, chi tiết đơn, kết quả thanh toán, đánh giá, thông báo, trang flash sale. Bấm "Mua hàng" hoặc "Đơn của tôi" hiện báo đang xây dựng.

## Người bán

### SE-07 Tổng quan

![Tổng quan người bán](images/SE-07.webp)

### SE-05 Đơn hàng

![Đơn hàng](images/SE-05.webp)

### SE-06 Chi tiết đơn

![Chi tiết đơn](images/SE-06.webp)

### SE-03 Sản phẩm

![Sản phẩm của shop](images/SE-03.webp)

### SE-04 Thêm, sửa sản phẩm

![Form sản phẩm](images/SE-04.webp)

### SE-02 Hồ sơ shop

![Hồ sơ shop](images/SE-02.webp)

### SE-01 Đăng nhập

![Đăng nhập](images/SE-01.webp)

Đăng nhập, mở shop và hồ sơ shop chạy bằng API. Sản phẩm, đơn hàng và tổng quan còn là dữ liệu mẫu, giống nhau ở mọi shop, có ghi rõ ở đầu màn.

## Quản trị

### AD-05 Tổng quan

![Tổng quan quản trị](images/AD-05.webp)

### AD-04 Shop

![Quản lý shop](images/AD-04.webp)

### AD-02 Sản phẩm

![Quản lý sản phẩm](images/AD-02.webp)

### AD-01 Danh mục

![Danh mục](images/AD-01.webp)

### AD-09 Người dùng

![Người dùng](images/AD-09.webp)

### AD-11 Role và quyền

![Role và quyền](images/AD-11.webp)

### AD-03 Đăng nhập

![Đăng nhập quản trị](images/AD-03.webp)

Menu và nút hiện theo quyền của người đăng nhập. Tổng quan còn dùng dữ liệu mẫu, có ghi rõ ở đầu màn. Ở màn Shop, số đơn hàng, doanh số là 0 tới khi có API.

## Dùng thử trọn một luồng

Phần đã làm đủ để thử các việc sau:

| Luồng     | Các bước                                                     | Thử được     |
| --------- | ------------------------------------------------------------ | ------------ |
| Mua hàng  | Tìm → xem chi tiết → chọn phân loại → thêm giỏ → đặt hàng    | Tới tìm kiếm |
| Bán hàng  | Mở shop → thêm sản phẩm → đăng bán                           | Trọn luồng   |
| Xử lý đơn | Chờ xác nhận → xác nhận → giao, hoặc hủy và trả kho          | Trọn luồng   |
| Quản trị  | Thêm danh mục, ẩn sản phẩm, khóa shop, tạo role và nhân viên | Trọn luồng   |

## Việc tiếp theo

M1, M2, phần shop và biến thể của M3 đã xong. Hiện **chưa có chỗ nào thêm sản phẩm mới** ngoài seed. Bước kế tiếp là người bán đăng sản phẩm, M3-API-03 và M3-API-04. Các việc khác ở [danh sách task](../../task-db/tasks.md).
