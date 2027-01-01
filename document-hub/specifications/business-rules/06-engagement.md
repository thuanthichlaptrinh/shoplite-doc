# Đánh giá, voucher, thông báo, chat (M6)

> Phác thảo. Viết kỹ khi sắp làm. Chưa chốt nằm trong module nào.

| Mã      | Quy tắc                                                                                                       |
| ------- | ------------------------------------------------------------------------------------------------------------- |
| REV-01  | Chỉ người đã nhận hàng được đánh giá, mỗi dòng hàng trong đơn một lần                                         |
| REV-02  | 1 tới 5 sao, nội dung tối đa 1000 ký tự                                                                       |
| VOU-01  | Voucher giảm số tiền cố định hoặc phần trăm có mức trần, có hạn dùng, giá trị đơn tối thiểu và tổng lượt dùng |
| VOU-02  | Không phát quá số lượt, kể cả khi nhiều người dùng cùng lúc                                                   |
| VOU-03  | Hủy đơn thì trả lại lượt                                                                                      |
| NOTI-01 | Đơn đổi trạng thái thì bên còn lại nhận thông báo ngay, không cần tải lại trang                               |
| NOTI-02 | Thông báo được lưu, mở app sau vẫn thấy                                                                       |

Cần nghĩ trước khi làm: voucher áp cho một shop hay cả checkout, và chia số tiền giảm cho các đơn thế nào.

## Chat giữa người mua và shop (đề xuất)

Module `chat`. Màn hình BU-18, SE-12.

| Mã      | Quy tắc                                                                                      |
| ------- | -------------------------------------------------------------------------------------------- |
| CHAT-01 | Mỗi cặp người mua và shop có đúng một hội thoại, dùng mãi về sau                             |
| CHAT-02 | Chỉ người mua mở hội thoại mới. Shop mở được khi người mua đã có đơn ở shop mình             |
| CHAT-03 | Chỉ hai bên của hội thoại đọc và gửi được. Nhân viên quản trị không đọc được tin nhắn        |
| CHAT-04 | Tin nhắn là chữ tối đa 1000 ký tự, một ảnh, một sản phẩm của shop, hoặc một đơn giữa hai bên |
| CHAT-05 | Gửi lại cùng một tin do mất mạng không tạo tin thứ hai                                       |
| CHAT-06 | Tin nhắn được lưu trước rồi mới đẩy đi. Mất kết nối không mất tin                            |
| CHAT-07 | Người gửi biết bên kia đã đọc tới đâu                                                        |
| CHAT-08 | Shop hoặc tài khoản bị khóa thì không gửi được tin mới, lịch sử vẫn đọc được                 |
| CHAT-09 | Mỗi người gửi tối đa 20 tin mỗi phút                                                         |
| CHAT-10 | Không tự chat với shop của mình                                                              |
