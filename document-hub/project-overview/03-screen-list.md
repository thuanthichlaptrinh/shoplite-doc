# Danh sách màn hình

Mã màn hình dùng trong API, task và test case. Viết spec mới: chép [mẫu](../templates/screen-spec.md) vào `specifications/screen/<app>/`, đặt tên `<mã>-<tên-ngắn>.md`, rồi gắn link ở cột Spec. Trạng thái làm tới đâu xem ở [danh sách task](../../task-db/tasks.md).

## Admin (`AD`)

| Mã    | Màn hình         | Đường dẫn     | Milestone                   | Spec                                                             |
| ----- | ---------------- | ------------- | --------------------------- | ---------------------------------------------------------------- |
| AD-01 | Quản lý danh mục | `/categories` | M1                          | [Đã viết](../specifications/screen/admin/AD-01-category-list.md) |
| AD-02 | Quản lý sản phẩm | `/products`   | M1, từ M3 chỉ còn xem và ẩn | Chưa viết                                                        |
| AD-03 | Đăng nhập        | `/login`      | M2                          | Chưa viết                                                        |
| AD-04 | Quản lý shop     | `/shops`      | M3                          | Chưa viết                                                        |

## Người bán (`SE`)

| Mã    | Màn hình                          | Đường dẫn                        | Milestone | Spec      |
| ----- | --------------------------------- | -------------------------------- | --------- | --------- |
| SE-01 | Đăng nhập                         | `/login`                         | M3        | Chưa viết |
| SE-02 | Mở shop, sửa thông tin shop       | `/shop`                          | M3        | Chưa viết |
| SE-03 | Danh sách sản phẩm                | `/products`                      | M3        | Chưa viết |
| SE-04 | Thêm, sửa sản phẩm: biến thể, ảnh | `/products/new`, `/products/:id` | M3        | Chưa viết |
| SE-05 | Danh sách đơn của shop            | `/orders`                        | M4        | Chưa viết |
| SE-06 | Chi tiết và xử lý đơn             | `/orders/:id`                    | M4        | Chưa viết |

## Người mua (`BU`)

| Mã    | Màn hình                       | Đường dẫn            | Milestone            | Spec      |
| ----- | ------------------------------ | -------------------- | -------------------- | --------- |
| BU-01 | Danh sách sản phẩm, tìm và lọc | `/`                  | M1, thêm bộ lọc ở M3 | Chưa viết |
| BU-02 | Đăng ký                        | `/register`          | M2                   | Chưa viết |
| BU-03 | Đăng nhập                      | `/login`             | M2                   | Chưa viết |
| BU-04 | Chi tiết sản phẩm              | `/products/:id`      | M3                   | Chưa viết |
| BU-05 | Giỏ hàng                       | `/cart`              | M4                   | Chưa viết |
| BU-06 | Đặt hàng                       | `/checkout`          | M4                   | Chưa viết |
| BU-07 | Đơn của tôi                    | `/orders`            | M4                   | Chưa viết |
| BU-08 | Chi tiết đơn                   | `/orders/:id`        | M4                   | Chưa viết |
| BU-09 | Kết quả thanh toán             | `/payment/result`    | M5                   | Chưa viết |
| BU-10 | Viết đánh giá                  | trong BU-08          | M6                   | Chưa viết |
| BU-11 | Thông báo                      | trên thanh đầu trang | M6                   | Chưa viết |
| BU-12 | Flash sale                     | `/flash-sale`        | M7                   | Chưa viết |
