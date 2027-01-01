# Identity: tài khoản và đăng nhập (M2)

Module `identity`. Màn hình AD-03, SE-01, BU-02, BU-03.

| Mã      | Quy tắc                                                                                                         |
| ------- | --------------------------------------------------------------------------------------------------------------- |
| AUTH-01 | Đăng ký bằng email, mật khẩu, họ tên. Tài khoản mới có vai trò `BUYER`                                          |
| AUTH-02 | Email duy nhất, không phân biệt hoa thường                                                                      |
| AUTH-03 | Mật khẩu từ 8 tới 72 ký tự, chỉ lưu bản băm                                                                     |
| AUTH-04 | Đăng nhập sai luôn báo cùng một câu, không lộ email có tồn tại hay không                                        |
| AUTH-05 | Access token sống 15 phút, trả trong body                                                                       |
| AUTH-06 | Refresh token sống 7 ngày, nằm trong cookie `httpOnly`, database chỉ lưu bản băm                                |
| AUTH-07 | Mỗi lần làm mới thì đổi refresh token. Token cũ bị dùng lại thì thu hồi mọi phiên bắt nguồn từ lần đăng nhập đó |
| AUTH-08 | Đăng xuất thu hồi refresh token hiện tại                                                                        |
| AUTH-09 | Chưa đăng nhập hoặc token hỏng trả 401, sai vai trò trả 403                                                     |
| AUTH-10 | Vai trò nằm trong access token. Vừa được thêm vai trò thì client làm mới token để nhận                          |
| AUTH-11 | Admin đầu tiên tạo bằng seed. Không có API tự cấp quyền admin                                                   |

Chưa làm: xác minh email, quên mật khẩu, đăng nhập Google. Giới hạn số lần đăng nhập làm ở M7.
