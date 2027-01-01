# WH-API-01: Nhận kết quả thanh toán

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung  |
| ---------- | --------- |
| API ID     | WH-API-01 |
| Khu vực    | webhook   |
| Trạng thái | Nháp      |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                          |
| ------------------- | --------------------------------- |
| Màn hình dùng       | -                                 |
| Module / bảng chính | `payment` / `t_payment`           |
| Loại                | Ghi                               |
| Idempotency         | Theo `t_payment.status`, xem 10.1 |
| Chống ghi đè        | Khóa dòng `t_payment`             |

### 3.2 Mô tả

VNPay gọi để báo kết quả giao dịch. Đây là nguồn **duy nhất** được phép chuyển checkout sang đã thanh toán. VNPay gửi bằng `GET`, và cần phản hồi theo định dạng của họ, không dùng envelope chung.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/webhooks/vnpay
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

| Tên                                         | Kiểu   | Bắt buộc | Mặc định | Quy tắc                                                |
| ------------------------------------------- | ------ | -------- | -------- | ------------------------------------------------------ |
| `vnp_TxnRef`                                | string | Có       | -        | `t_payment.id`                                         |
| `vnp_Amount`                                | string | Có       | -        | Số đồng nhân 100                                       |
| `vnp_ResponseCode`, `vnp_TransactionStatus` | string | Có       | -        | Cả hai bằng `00` mới là thành công                     |
| `vnp_TransactionNo`                         | string | Có       | -        | Mã giao dịch phía VNPay                                |
| `vnp_SecureHash`                            | string | Có       | -        | Chữ ký HMAC-SHA512                                     |
| Các `vnp_*` khác                            | string | Không    | -        | **Không** từ chối tham số lạ; đều được tính vào chữ ký |

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{ "RspCode": "00", "Message": "Confirm Success" }
```

### 6.2 Định nghĩa trường

| Trường    | Cột DB | Kiểu   | Cho null | Mô tả                           |
| --------- | ------ | ------ | -------- | ------------------------------- |
| `RspCode` | -      | string | Không    | Mọi trường hợp đều trả HTTP 200 |
| `Message` | -      | string | Không    |                                 |

### 6.3 Mã lỗi

| Status | `code`       | Khi nào                            | `field` / `message_key` | Frontend xử lý    |
| ------ | ------------ | ---------------------------------- | ----------------------- | ----------------- |
| 200    | `RspCode 97` | Chữ ký sai                         | -                       | Không có frontend |
| 200    | `RspCode 01` | Không có giao dịch này             | -                       | -                 |
| 200    | `RspCode 04` | Số tiền không khớp                 | -                       | -                 |
| 200    | `RspCode 02` | Giao dịch đã xử lý rồi             | -                       | -                 |
| 200    | `RspCode 99` | Lỗi của ShopLite, VNPay sẽ gọi lại | -                       | -                 |

## 7. Validation

| Bước | Kiểm tra                                   | Lỗi trả về |
| ---- | ------------------------------------------ | ---------- |
| 1    | Chữ ký, so sánh bằng hàm thời gian cố định | 97         |
| 2    | Có giao dịch                               | 01         |
| 3    | Số tiền khớp `t_payment.amount`            | 04         |
| 4    | Giao dịch còn `PENDING`                    | 02         |

## 8. Quy tắc nghiệp vụ

| Mã                                                                                                  | Áp dụng thế nào ở API này |
| --------------------------------------------------------------------------------------------------- | ------------------------- |
| [PAY-03 → PAY-05](../../business-rules/05-payment.md), [PAY-08](../../business-rules/05-payment.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

| Trạng thái hiện tại | Hành động           | Trạng thái mới |
| ------------------- | ------------------- | -------------- |
| `PENDING`           | Cổng báo thành công | `SUCCEEDED`    |
| `PENDING`           | Cổng báo thất bại   | `FAILED`       |

## 9. Phân quyền

| Vai trò         | Phạm vi dữ liệu                        |
| --------------- | -------------------------------------- |
| Cổng thanh toán | Xác minh bằng chữ ký, không dùng token |

## 10. Xử lý

### 10.1 Các bước

1. Kiểm tra chữ ký **trước** khi đụng tới database.
2. Khóa dòng `t_payment` bằng `FOR UPDATE`. Hai lần gọi cùng lúc sẽ xếp hàng, lần sau thấy trạng thái đã đổi và trả 02.
3. Thất bại: ghi `FAILED`. Checkout vẫn chờ, người mua trả lại được tới khi hết hạn.
4. Thành công: ghi `SUCCEEDED`, rồi đổi checkout `PENDING_PAYMENT` → `PAID` bằng câu có điều kiện.
   - Đổi được: chuyển mọi đơn sang `PENDING_CONFIRMATION`, ghi lịch sử.
   - Không đổi được, vì checkout đã hủy hoặc đã được trả bằng lần khác: **không mở lại đơn**, ghi `refund_required_at`.

### 10.2 Transaction và khóa

Một transaction cho bước 2 tới 4. Module `payment` gọi `public-api` của `ordering` để đổi checkout và đơn.

### 10.3 Bảng đọc và ghi

| Bảng                     | Thao tác                    | Điều kiện        |
| ------------------------ | --------------------------- | ---------------- |
| `t_payment`              | SELECT … FOR UPDATE, UPDATE | `id`             |
| `t_checkout`, `t_order`  | UPDATE                      | Qua `ordering`   |
| `t_order_status_history` | INSERT                      | `actor = SYSTEM` |

### 10.4 Việc làm sau commit

Gửi email đã thanh toán qua queue, báo cho shop (từ M6).

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Log mọi lần gọi: mã giao dịch, kết quả. Sai chữ ký hoặc sai số tiền log mức cảnh báo. Không log chữ ký.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Cần URL công khai. Chạy ở máy thì dùng tunnel.

## 13. Ghi chú test

Cần thử: gửi 2 lần cùng lúc; sửa số tiền; sửa chữ ký; tiền về sau khi đã hủy; hai lần trả đều thành công.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                          | Giả định đang dùng                                                                 |
| --- | ------------------------------------------------ | ---------------------------------------------------------------------------------- |
| 1   | Webhook không bao giờ tới (mạng lỗi, server tắt) | VNPay tự gọi lại vài lần. Muốn chắc chắn thì cần API đối soát đề xuất AD-08-API-04 |
