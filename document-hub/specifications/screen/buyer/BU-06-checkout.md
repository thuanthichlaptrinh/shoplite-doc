# BU-06: Đặt hàng

## 1. Thông tin màn hình

| Hạng mục   | Nội dung             |
| ---------- | -------------------- |
| Screen ID  | BU-06                |
| App        | buyer                |
| Đường dẫn  | `/checkout`          |
| Người dùng | BUYER                |
| Milestone  | M4, bổ sung ở M5, M6 |
| Trạng thái | Nháp                 |

## 2. Mục đích

Người mua nhập nơi nhận, chọn cách trả tiền, xem lại tổng tiền rồi đặt.

## 3. Điều kiện truy cập

Cần đăng nhập. Chưa đăng nhập thì sang [BU-03](BU-03-login.md), xong quay lại đúng trang này.

## 4. Di chuyển màn hình

| Từ                     | Hành động                 | Tới                                                  |
| ---------------------- | ------------------------- | ---------------------------------------------------- |
| [BU-05](BU-05-cart.md) | Mua hàng                  | BU-06                                                |
| BU-06                  | Đặt xong, trả khi nhận    | [BU-07](BU-07-order-list.md), báo đã đặt hàng        |
| BU-06                  | Đặt xong, trả online (M5) | Trang VNPay, rồi về [BU-09](BU-09-payment-result.md) |

## 5. Bố cục

Chưa có giao diện.

Hai cột: bên trái nơi nhận, sản phẩm theo shop, cách trả tiền; bên phải thẻ tổng tiền đứng yên khi cuộn, có nút Đặt hàng. Màn hình hẹp thì tổng tiền và nút dính ở đáy.

## 6. Thành phần

### Nội dung

| ID  | Tên            | Loại                | Input | Bắt buộc | Mặc định         | Nguồn            | Mô tả                                                                  |
| --- | -------------- | ------------------- | ----- | -------- | ---------------- | ---------------- | ---------------------------------------------------------------------- |
| I01 | Tên người nhận | Ô nhập              | Có    | Có       | Họ tên tài khoản | `recipient_name` | Tối đa 100                                                             |
| I02 | Điện thoại     | Ô nhập              | Có    | Có       | Rỗng             | `phone`          | 10 số, bắt đầu bằng 0                                                  |
| I03 | Địa chỉ        | Ô nhiều dòng        | Có    | Có       | Rỗng             | `address`        | 10 tới 255 ký tự                                                       |
| I04 | Lời nhắn       | Ô nhập              | Có    | Không    | Rỗng             | `note`           | Tối đa 200                                                             |
| I05 | Sản phẩm       | Danh sách theo shop | -     | -        | -                | BU-05-API-01     | Chỉ món đã chọn                                                        |
| I06 | Voucher        | Chọn cho từng shop  | Có    | Không    | Không dùng       | BU-06-API-03     | **Từ M6.** Mở hộp thoại; voucher chưa đủ điều kiện thì mờ và ghi lý do |
| I07 | Cách trả tiền  | Chọn một            | Có    | Có       | Khi nhận hàng    | `payment_method` | **Từ M5** có thêm VNPay                                                |
| I08 | Tổng tiền      | Bảng nhỏ            | -     | -        | -                | Tính từ I05, I06 | Tiền hàng, giảm giá, phí vận chuyển 0 đồng, tổng                       |
| I09 | Đặt hàng       | Nút                 | -     | -        | -                | -                | Khóa khi đang gửi                                                      |

## 7. Validation

| ID  | Thành phần    | Điều kiện             | Message key                |
| --- | ------------- | --------------------- | -------------------------- |
| V01 | I01, I02, I03 | Không để trống        | `validation.required`      |
| V02 | I02           | 10 số, bắt đầu bằng 0 | `validation.phone`         |
| V03 | I03           | Từ 10 ký tự           | `validation.address_short` |

## 8. Sự kiện

| ID  | Loại | Khi nào              | Xử lý                                                                                                    |
| --- | ---- | -------------------- | -------------------------------------------------------------------------------------------------------- |
| E01 | api  | Mở màn hình          | Gọi [BU-05-API-01](../../api/buyer/BU-05-API-01-get-cart.md), giữ các món đã chọn. Tạo `Idempotency-Key` |
| E02 | api  | Đặt hàng             | Kiểm tra mục 7, gọi [BU-06-API-01](../../api/buyer/BU-06-API-01-place-order.md) với tổng ở I08           |
| E03 | api  | Đặt xong, trả online | Gọi [BU-06-API-02](../../api/buyer/BU-06-API-02-create-payment.md), chuyển trang sang VNPay              |
| E04 | api  | Mất mạng ở E02       | Hiện nút Thử lại, gửi lại với **cùng key**, nên không bao giờ thành hai đơn                              |
| E05 | api  | 409 `PRICE_CHANGED`  | Tải lại giỏ, báo giá cũ và giá mới, tạo key mới, **chờ người mua bấm lại**                               |
| E06 | api  | Chọn voucher (M6)    | Gọi [BU-06-API-03](../../api/buyer/BU-06-API-03-list-vouchers.md)                                        |

## 9. API sử dụng

| API ID                                                                        | Dùng ở sự kiện | Trường gửi lên lấy từ đâu                                       |
| ----------------------------------------------------------------------------- | -------------- | --------------------------------------------------------------- |
| [BU-05-API-01](../../api/buyer/BU-05-API-01-get-cart.md) Giỏ                  | E01, E05       | Không gửi gì                                                    |
| [BU-06-API-01](../../api/buyer/BU-06-API-01-place-order.md) Đặt hàng          | E02, E04       | `item_ids` ← BU-05, `expected_total` ← I08, còn lại I01 tới I07 |
| [BU-06-API-02](../../api/buyer/BU-06-API-02-create-payment.md) Tạo thanh toán | E03            | `id` checkout vừa tạo                                           |
| [BU-06-API-03](../../api/buyer/BU-06-API-03-list-vouchers.md) Voucher         | E06            | `item_ids`                                                      |

## 10. Thông báo

| Message key                 | Nội dung                                                           | Hiện ở đâu              |
| --------------------------- | ------------------------------------------------------------------ | ----------------------- |
| `checkout.placed`           | Đặt hàng thành công                                                | Thông báo nổi ở BU-07   |
| `business.price_changed`    | Giá vừa thay đổi: {{old}} thành {{new}}. Hãy xem lại trước khi đặt | Khung trên nút Đặt hàng |
| `business.not_enough_stock` | Chỉ còn {{available}} sản phẩm                                     | Dưới món                |

## 11. Trạng thái và lỗi

| Tình huống                  | Giao diện                                                             |
| --------------------------- | --------------------------------------------------------------------- |
| Mở thẳng URL, chưa chọn món | Về BU-05                                                              |
| Tải lỗi                     | Khung lỗi, có nút Thử lại                                             |
| 409 `OUT_OF_STOCK`          | Đánh dấu từng món thiếu, kèm số còn lại và nút về giỏ                 |
| Đặt được nhưng E03 lỗi      | Đơn đã có; sang [BU-09](BU-09-payment-result.md), ở đó có nút trả lại |

## 12. Liên quan

- Quy tắc: [ORD-01 → ORD-09](../../business-rules/04-ordering.md), [ORD-13](../../business-rules/04-ordering.md)
- Test case: TC-ORD-001 → TC-ORD-005, TC-ORD-011
- Task: M4-UI-02, M5-UI-01, M6-UI-01

## 13. Chưa chốt

| #   | Câu hỏi                                                 | Giả định đang dùng                                         |
| --- | ------------------------------------------------------- | ---------------------------------------------------------- |
| 1   | Có sổ địa chỉ không? Q4 đang chọn là không              | Nhập mỗi lần. Nếu duyệt BU-16 thì thêm chọn địa chỉ đã lưu |
| 2   | Tổng tiền tính ở trình duyệt có thể lệch khi có voucher | Nếu duyệt API tính thử BU-06-API-04 thì lấy tổng từ đó     |
