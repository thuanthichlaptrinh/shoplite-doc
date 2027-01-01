# Danh mục API

Nơi duy nhất liệt kê API và trạng thái spec. Mọi đường dẫn có tiền tố `/api/v1`. API của M6 và M7 thêm vào khi viết đặc tả cho hai milestone đó.

- **Mã:** `<màn hình chính>-API-<số>`. API không thuộc riêng màn nào dùng `AUTH-API` hoặc `WH-API`.
- **Viết spec mới:** chép [mẫu](../../templates/api-spec.md) vào thư mục của khu vực, đặt tên `<mã>-<tên-ngắn>.md`, rồi gắn link ở cột Spec.
- **Code:** API đã có trong `shoplite-api` chưa.

## Admin (`admin/`)

| Mã           | Method | Đường dẫn                     | Việc                   | Màn hình | M   | Code | Spec                                             |
| ------------ | ------ | ----------------------------- | ---------------------- | -------- | --- | ---- | ------------------------------------------------ |
| AD-01-API-01 | GET    | `/admin/categories`           | Danh sách danh mục     | AD-01    | M1  | Có   | [Đã viết](admin/AD-01-API-01-list-categories.md) |
| AD-01-API-02 | GET    | `/admin/categories/{id}`      | Chi tiết danh mục      | -        | M1  | Có   | Chưa viết                                        |
| AD-01-API-03 | POST   | `/admin/categories`           | Thêm danh mục          | AD-01    | M1  | Có   | Chưa viết                                        |
| AD-01-API-04 | PUT    | `/admin/categories/{id}`      | Sửa danh mục           | AD-01    | M1  | Có   | [Đã viết](admin/AD-01-API-04-update-category.md) |
| AD-01-API-05 | DELETE | `/admin/categories/{id}`      | Xóa danh mục           | AD-01    | M1  | Có   | Chưa viết                                        |
| AD-02-API-01 | GET    | `/admin/products`             | Danh sách sản phẩm     | AD-02    | M1  |      | Chưa viết                                        |
| AD-02-API-02 | GET    | `/admin/products/{id}`        | Chi tiết sản phẩm      | AD-02    | M1  |      | Chưa viết                                        |
| AD-02-API-03 | POST   | `/admin/products`             | Thêm sản phẩm, gỡ ở M3 | AD-02    | M1  |      | Chưa viết                                        |
| AD-02-API-04 | PUT    | `/admin/products/{id}`        | Sửa sản phẩm, gỡ ở M3  | AD-02    | M1  |      | Chưa viết                                        |
| AD-02-API-05 | DELETE | `/admin/products/{id}`        | Xóa sản phẩm, gỡ ở M3  | AD-02    | M1  |      | Chưa viết                                        |
| AD-02-API-06 | POST   | `/admin/products/{id}/hide`   | Ẩn sản phẩm            | AD-02    | M3  |      | Chưa viết                                        |
| AD-02-API-07 | POST   | `/admin/products/{id}/unhide` | Bỏ ẩn sản phẩm         | AD-02    | M3  |      | Chưa viết                                        |
| AD-04-API-01 | GET    | `/admin/shops`                | Danh sách shop         | AD-04    | M3  |      | Chưa viết                                        |
| AD-04-API-02 | POST   | `/admin/shops/{id}/suspend`   | Khóa shop              | AD-04    | M3  |      | Chưa viết                                        |
| AD-04-API-03 | POST   | `/admin/shops/{id}/activate`  | Mở lại shop            | AD-04    | M3  |      | Chưa viết                                        |

## Người bán (`seller/`)

| Mã           | Method | Đường dẫn                         | Việc                       | Màn hình     | M   | Code | Spec      |
| ------------ | ------ | --------------------------------- | -------------------------- | ------------ | --- | ---- | --------- |
| SE-02-API-01 | GET    | `/seller/shop`                    | Shop của tôi               | SE-02        | M3  |      | Chưa viết |
| SE-02-API-02 | POST   | `/seller/shop`                    | Mở shop, chỉ cần đăng nhập | SE-02        | M3  |      | Chưa viết |
| SE-02-API-03 | PUT    | `/seller/shop`                    | Sửa shop                   | SE-02        | M3  |      | Chưa viết |
| SE-03-API-01 | GET    | `/seller/products`                | Sản phẩm của shop          | SE-03        | M3  |      | Chưa viết |
| SE-03-API-02 | DELETE | `/seller/products/{id}`           | Xóa sản phẩm               | SE-03        | M3  |      | Chưa viết |
| SE-03-API-03 | POST   | `/seller/products/{id}/publish`   | Đăng bán                   | SE-03, SE-04 | M3  |      | Chưa viết |
| SE-03-API-04 | POST   | `/seller/products/{id}/unpublish` | Ngừng bán                  | SE-03, SE-04 | M3  |      | Chưa viết |
| SE-04-API-01 | GET    | `/seller/products/{id}`           | Chi tiết để sửa            | SE-04        | M3  |      | Chưa viết |
| SE-04-API-02 | POST   | `/seller/products`                | Thêm sản phẩm              | SE-04        | M3  |      | Chưa viết |
| SE-04-API-03 | PUT    | `/seller/products/{id}`           | Sửa sản phẩm               | SE-04        | M3  |      | Chưa viết |
| SE-04-API-04 | POST   | `/seller/uploads`                 | Tải ảnh lên                | SE-04        | M3  |      | Chưa viết |
| SE-05-API-01 | GET    | `/seller/orders`                  | Đơn của shop               | SE-05        | M4  |      | Chưa viết |
| SE-06-API-01 | GET    | `/seller/orders/{id}`             | Chi tiết đơn               | SE-06        | M4  |      | Chưa viết |
| SE-06-API-02 | POST   | `/seller/orders/{id}/confirm`     | Xác nhận đơn               | SE-06        | M4  |      | Chưa viết |
| SE-06-API-03 | POST   | `/seller/orders/{id}/ship`        | Giao hàng                  | SE-06        | M4  |      | Chưa viết |
| SE-06-API-04 | POST   | `/seller/orders/{id}/cancel`      | Hủy đơn, bắt buộc có lý do | SE-06        | M4  |      | Chưa viết |

## Người mua (`buyer/`)

| Mã           | Method | Đường dẫn                        | Việc                             | Màn hình     | M   | Code | Spec      |
| ------------ | ------ | -------------------------------- | -------------------------------- | ------------ | --- | ---- | --------- |
| BU-01-API-01 | GET    | `/buyer/categories`              | Cây danh mục                     | BU-01, SE-04 | M1  |      | Chưa viết |
| BU-01-API-02 | GET    | `/buyer/products`                | Tìm sản phẩm, thêm bộ lọc ở M3   | BU-01        | M1  |      | Chưa viết |
| BU-04-API-01 | GET    | `/buyer/products/{id}`           | Chi tiết sản phẩm                | BU-04        | M3  |      | Chưa viết |
| BU-05-API-01 | GET    | `/buyer/cart`                    | Xem giỏ                          | BU-05, BU-06 | M4  |      | Chưa viết |
| BU-05-API-02 | POST   | `/buyer/cart/items`              | Thêm vào giỏ                     | BU-04        | M4  |      | Chưa viết |
| BU-05-API-03 | PUT    | `/buyer/cart/items/{id}`         | Đổi số lượng                     | BU-05        | M4  |      | Chưa viết |
| BU-05-API-04 | DELETE | `/buyer/cart/items/{id}`         | Bỏ món                           | BU-05        | M4  |      | Chưa viết |
| BU-06-API-01 | POST   | `/buyer/checkouts`               | Đặt hàng                         | BU-06        | M4  |      | Chưa viết |
| BU-06-API-02 | POST   | `/buyer/checkouts/{id}/payments` | Tạo thanh toán, trả URL của cổng | BU-06        | M5  |      | Chưa viết |
| BU-07-API-01 | GET    | `/buyer/orders`                  | Đơn của tôi                      | BU-07        | M4  |      | Chưa viết |
| BU-08-API-01 | GET    | `/buyer/orders/{id}`             | Chi tiết đơn                     | BU-08        | M4  |      | Chưa viết |
| BU-08-API-02 | POST   | `/buyer/orders/{id}/cancel`      | Hủy đơn                          | BU-08        | M4  |      | Chưa viết |
| BU-08-API-03 | POST   | `/buyer/orders/{id}/receive`     | Đã nhận hàng                     | BU-08        | M4  |      | Chưa viết |
| BU-09-API-01 | GET    | `/buyer/checkouts/{id}`          | Trạng thái thanh toán            | BU-09        | M5  |      | Chưa viết |
| BU-09-API-02 | POST   | `/buyer/checkouts/{id}/cancel`   | Hủy khi đang chờ thanh toán      | BU-09        | M5  |      | Chưa viết |

## Tài khoản (`auth/`)

| Mã          | Method | Đường dẫn        | Việc                          | Màn hình            | M   | Code | Spec      |
| ----------- | ------ | ---------------- | ----------------------------- | ------------------- | --- | ---- | --------- |
| AUTH-API-01 | POST   | `/auth/register` | Đăng ký                       | BU-02               | M2  |      | Chưa viết |
| AUTH-API-02 | POST   | `/auth/login`    | Đăng nhập                     | AD-03, SE-01, BU-03 | M2  |      | Chưa viết |
| AUTH-API-03 | POST   | `/auth/refresh`  | Đổi token mới                 | Mọi app             | M2  |      | Chưa viết |
| AUTH-API-04 | POST   | `/auth/logout`   | Đăng xuất                     | Mọi app             | M2  |      | Chưa viết |
| AUTH-API-05 | GET    | `/auth/me`       | Thông tin và vai trò của mình | Mọi app             | M2  |      | Chưa viết |

## Webhook (`webhook/`)

| Mã        | Method    | Đường dẫn         | Việc                    | Màn hình | M   | Code | Spec      |
| --------- | --------- | ----------------- | ----------------------- | -------- | --- | ---- | --------- |
| WH-API-01 | Theo cổng | `/webhooks/vnpay` | Nhận kết quả thanh toán | -        | M5  |      | Chưa viết |
