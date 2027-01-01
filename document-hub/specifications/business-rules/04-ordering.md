# Ordering: giỏ hàng và đơn hàng (M4)

Module `ordering`. Màn hình BU-05 tới BU-08, SE-05, SE-06. Xem [sơ đồ đặt hàng và vòng đời đơn](../../project-overview/02-business-flow.md).

## Giỏ hàng

| Mã      | Quy tắc                                                                                       |
| ------- | --------------------------------------------------------------------------------------------- |
| CART-01 | Phải đăng nhập mới có giỏ hàng. Mỗi người một giỏ                                             |
| CART-02 | Thêm biến thể đã có trong giỏ thì cộng dồn số lượng                                           |
| CART-03 | Số lượng từ 1 tới 99, và không quá tồn kho lúc thêm hoặc sửa                                  |
| CART-04 | Giỏ **không** giữ hàng và không lưu giá. Luôn hiện giá hiện tại                               |
| CART-05 | Món không còn bán hoặc không đủ hàng vẫn hiện trong giỏ, có ghi lý do, và không chọn mua được |

## Đặt hàng

| Mã     | Quy tắc                                                                                                          |
| ------ | ---------------------------------------------------------------------------------------------------------------- |
| ORD-01 | Người mua chọn một phần hoặc cả giỏ để đặt                                                                       |
| ORD-02 | Một lần đặt tạo 1 `Checkout` và mỗi shop một `Order`                                                             |
| ORD-03 | Giá do server tính. Client gửi `expected_total`; khác số server tính thì trả 409 `PRICE_CHANGED` và không tạo gì |
| ORD-04 | Trừ kho lúc đặt. **Không bao giờ bán âm kho**, kể cả khi nhiều người đặt cùng lúc                                |
| ORD-05 | Một món không đủ thì cả lần đặt thất bại, trả 409 `OUT_OF_STOCK` kèm món bị thiếu                                |
| ORD-06 | Miễn phí vận chuyển trong MVP (Q2)                                                                               |
| ORD-07 | Địa chỉ gồm tên người nhận, điện thoại, địa chỉ; nhập mỗi lần đặt (Q4) và lưu vào checkout                       |
| ORD-08 | Đơn chép lại tên sản phẩm, tên biến thể, đơn giá lúc mua. Người bán sửa sản phẩm không làm đổi đơn cũ            |
| ORD-09 | Bắt buộc có `Idempotency-Key`. Gửi lại cùng key và nội dung trả kết quả cũ; cùng key khác nội dung trả 409       |
| ORD-13 | Không mua được hàng của chính shop mình                                                                          |

## Xử lý đơn

| Mã     | Quy tắc                                                                                                                |
| ------ | ---------------------------------------------------------------------------------------------------------------------- |
| ORD-10 | Chỉ chuyển trạng thái theo sơ đồ, sai thì trả 409 `INVALID_STATE_TRANSITION`. Người mua là người xác nhận đã nhận (Q3) |
| ORD-11 | Hủy đơn trả hàng về kho trong cùng transaction, đúng một lần                                                           |
| ORD-12 | Lưu lịch sử: trạng thái nào, lúc nào, ai đổi, lý do hủy. Lịch sử chỉ thêm, không sửa                                   |
| ORD-14 | Hai bên đổi trạng thái cùng lúc thì chỉ một bên thành công                                                             |
