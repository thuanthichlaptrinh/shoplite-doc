# Identity: tài khoản, người dùng, phân quyền (M2, backend đã có)

Module `identity`. Màn hình AD-03, AD-09, AD-11, SE-01, BU-02, BU-03.

## Đăng nhập

| Mã      | Quy tắc                                                                                                                                                              |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AUTH-01 | Đăng ký bằng email, mật khẩu, họ tên. Tài khoản mới có vai trò `BUYER`                                                                                               |
| AUTH-02 | Email duy nhất, không phân biệt hoa thường                                                                                                                           |
| AUTH-03 | Mật khẩu từ 8 tới 72 ký tự, chỉ lưu bản băm                                                                                                                          |
| AUTH-04 | Đăng nhập sai luôn báo cùng một câu, không lộ email có tồn tại hay không                                                                                             |
| AUTH-05 | Access token sống 15 phút, trả trong body                                                                                                                            |
| AUTH-06 | Refresh token sống 7 ngày, nằm trong cookie `httpOnly` riêng của từng app, database chỉ lưu bản băm                                                                  |
| AUTH-07 | Mỗi lần làm mới thì đổi refresh token. Token cũ bị dùng lại thì thu hồi mọi phiên bắt nguồn từ lần đăng nhập đó                                                      |
| AUTH-08 | Đăng xuất thu hồi refresh token hiện tại                                                                                                                             |
| AUTH-09 | Chưa đăng nhập hoặc token hỏng trả 401; thiếu vai trò hoặc thiếu quyền trả 403                                                                                       |
| AUTH-10 | `BUYER`, `SELLER` đọc từ access token; vừa được thêm thì client làm mới token để nhận. Quyền vào API `/admin` đọc từ database ở mỗi request, nên thu hồi là mất ngay |
| AUTH-11 | `SUPER_ADMIN` đầu tiên tạo bằng seed. Sau đó tạo nhân viên và gán role qua AD-09. Không có API nào để tự cấp quyền cho chính mình                                    |

Chưa làm: xác minh email, quên mật khẩu, đăng nhập Google. Giới hạn số lần đăng nhập làm ở M7.

## Người dùng

| Mã      | Quy tắc                                                                                                                                                     |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| USER-01 | Người có quyền `user.manage` tạo được tài khoản nhân viên. Hệ thống sinh mật khẩu tạm, chỉ hiện một lần                                                     |
| USER-02 | Đăng nhập bằng mật khẩu tạm thì phải đổi mật khẩu trước khi làm việc khác                                                                                   |
| USER-03 | Trạng thái `ACTIVE` hoặc `LOCKED`. Khóa thì thu hồi mọi phiên và không đăng nhập được                                                                       |
| USER-04 | Không tự khóa, tự xóa, tự đổi role của chính mình                                                                                                           |
| USER-05 | Luôn còn ít nhất một `SUPER_ADMIN` đang hoạt động, kể cả khi hai người thao tác cùng lúc                                                                    |
| USER-06 | Chỉ xóa mềm được người chưa có shop và chưa có đơn hàng. Còn lại thì khóa                                                                                   |
| USER-07 | `BUYER` có khi tạo tài khoản, `SELLER` có khi mở shop. Không gán hay gỡ hai role này bằng tay                                                               |
| USER-08 | Chỉ sửa, khóa, xóa, đổi role, cấp lại mật khẩu được cho người có quyền **không cao hơn mình**. Riêng `SUPER_ADMIN` chỉ `SUPER_ADMIN` khác mới đụng tới được |
| USER-09 | Mọi thay đổi về người dùng và role ghi vào `t_audit_log`, trong cùng transaction                                                                            |

## Role và quyền

Một người có nhiều role, một role có nhiều quyền. Quyền của một người là **hợp** của các role.

| Mã      | Quy tắc                                                                                                     |
| ------- | ----------------------------------------------------------------------------------------------------------- |
| ROLE-01 | Quyền là danh sách cố định trong code. Admin tạo role và chọn quyền cho role, không tạo được quyền mới      |
| ROLE-02 | `SUPER_ADMIN`, `BUYER`, `SELLER` là role hệ thống: không sửa, không xóa. `SUPER_ADMIN` luôn có mọi quyền    |
| ROLE-03 | Mã role dạng `^[A-Z][A-Z0-9_]{1,49}$`, duy nhất, không đổi được sau khi tạo. Tên tối đa 100 ký tự, duy nhất |
| ROLE-04 | Không xóa được role còn người dùng                                                                          |
| ROLE-05 | Chỉ cho được quyền mà mình đang có: áp dụng khi tạo role, sửa role và gán role                              |
| ROLE-06 | Đổi quyền của role có hiệu lực ngay ở request tiếp theo của mọi người giữ role đó                           |

### Danh sách quyền

**Mở [permission-list.csv](../permission-list.csv).** Mỗi dòng là một quyền: cho phép làm gì, màn hình và API nào cần, role nào có sẵn. Thêm hay đổi quyền thì sửa trong file đó.

`BUYER` và `SELLER` không có quyền nào trong danh sách. API của người mua, người bán kiểm tra theo role và theo chủ dữ liệu.

`ADMIN` là role mẫu do seed tạo, **không phải** role hệ thống: sửa quyền hoặc xóa được như role tự tạo.
