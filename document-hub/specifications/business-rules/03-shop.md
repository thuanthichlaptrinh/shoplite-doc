# Shop (M3, đã có API shop)

Module `shop`. Màn hình SE-02, AD-04.

| Mã      | Quy tắc                                                                                                    |
| ------- | ---------------------------------------------------------------------------------------------------------- |
| SHOP-01 | Người dùng đã đăng nhập mở được shop ngay, không cần duyệt (Q1). Mở xong có thêm vai trò `SELLER`          |
| SHOP-02 | Mỗi người một shop                                                                                         |
| SHOP-03 | Tên shop bắt buộc, tối đa 100 ký tự, duy nhất, không phân biệt hoa thường                                  |
| SHOP-04 | Trạng thái `ACTIVE` hoặc `SUSPENDED`, chỉ admin đổi được                                                   |
| SHOP-07 | Shop có nơi gửi hàng (bắt buộc) và phần giới thiệu tối đa 500 ký tự                                        |
| SHOP-05 | Shop bị khóa: sản phẩm không hiện với người mua và không đặt được. Đơn đã có vẫn xử lý tiếp                |
| SHOP-06 | Người bán chỉ thấy dữ liệu của shop mình. Shop lấy từ người đang đăng nhập, không nhận `shop_id` từ client |
