# Payment: thanh toán online (M5)

Module `payment`. Màn hình BU-06, BU-09. Chỉ dùng môi trường sandbox.

| Mã     | Quy tắc                                                                                       |
| ------ | --------------------------------------------------------------------------------------------- |
| PAY-01 | Cổng thanh toán là VNPay sandbox (Q5), đứng sau một port để đổi được                          |
| PAY-02 | Thanh toán cho cả `Checkout`, không cho từng đơn                                              |
| PAY-03 | Chỉ tin webhook có chữ ký đúng và số tiền khớp                                                |
| PAY-04 | Cùng một giao dịch gửi webhook nhiều lần chỉ được xử lý một lần                               |
| PAY-05 | Trả tiền thành công thì mọi đơn của checkout chuyển sang `PENDING_CONFIRMATION` cùng lúc      |
| PAY-06 | Quá 15 phút chưa trả thì hủy cả checkout và trả hàng về kho (Q6)                              |
| PAY-07 | Khi đang chờ thanh toán, người mua chỉ hủy được cả checkout, không hủy lẻ từng đơn            |
| PAY-08 | Tiền về sau khi đã hủy: không mở lại đơn, đánh dấu cần hoàn tiền                              |
| PAY-09 | Đơn đã trả tiền mà bị hủy: đánh dấu cần hoàn tiền. Hoàn tiền làm tay, ngoài hệ thống          |
| PAY-10 | Gửi email khi đặt hàng, khi thanh toán xong, khi đơn bị hủy. Gửi email lỗi không làm hỏng đơn |
