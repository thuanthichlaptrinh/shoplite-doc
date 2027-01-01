# BU-06-API-02: Tạo thanh toán

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | BU-06-API-02 |
| Khu vực    | buyer        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                                                                                                                                                               |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Màn hình dùng       | [BU-06](../../screen/buyer/BU-06-checkout.md), [BU-08](../../screen/buyer/BU-08-order-detail.md), [BU-07](../../screen/buyer/BU-07-order-list.md), [BU-09](../../screen/buyer/BU-09-payment-result.md) |
| Module / bảng chính | `payment` / `t_payment`                                                                                                                                                                                |
| Loại                | Ghi                                                                                                                                                                                                    |
| Idempotency         | Không có. Nhiều lần thanh toán cho một checkout là hợp lệ; việc chống trả hai lần nằm ở [WH-API-01](../webhook/WH-API-01-vnpay-ipn.md)                                                                 |
| Chống ghi đè        | Không áp dụng                                                                                                                                                                                          |

### 3.2 Mô tả

Tạo một lần thanh toán cho cả checkout và trả URL của VNPay để chuyển người mua sang. Bấm trả lại thì tạo lần mới.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/buyer/checkouts/{id}/payments
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

| Tên  | Kiểu    | Mô tả    |
| ---- | ------- | -------- |
| `id` | integer | Checkout |

### 4.4 Query parameter

Không áp dụng.

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`201`

```json
{
  "data": {
    "payment_id": 900,
    "payment_url": "https://sandbox.vnpayment.vn/paymentv2/vpcpay.html?…",
    "expires_at": "2027-01-01T10:27:02.854Z"
  }
}
```

### 6.2 Định nghĩa trường

| Trường             | Cột DB                  | Kiểu     | Cho null | Mô tả                                         |
| ------------------ | ----------------------- | -------- | -------- | --------------------------------------------- |
| `data.payment_url` | -                       | string   | Không    | Đã ký. Giao diện chuyển trang ngay, không lưu |
| `data.expires_at`  | `t_checkout.expires_at` | datetime | Không    | Không gia hạn khi trả lại                     |

### 6.3 Mã lỗi

| Status | `code`                     | Khi nào                                            | `field` / `message_key` | Frontend xử lý               |
| ------ | -------------------------- | -------------------------------------------------- | ----------------------- | ---------------------------- |
| 400    | `BAD_REQUEST`              | `id` không phải số                                 | -                       | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`                | Không tồn tại, hoặc ngoài phạm vi ở mục 9          | -                       | Thông báo, tải lại danh sách |
| 409    | `INVALID_STATE_TRANSITION` | Checkout đã trả tiền, đã hủy, quá hạn, hoặc là COD | -                       | Tải lại trạng thái           |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                         | Áp dụng thế nào ở API này |
| ------------------------------------------------------------------------------------------ | ------------------------- |
| [PAY-01](../../business-rules/05-payment.md), [PAY-02](../../business-rules/05-payment.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò | Phạm vi dữ liệu      |
| ------- | -------------------- |
| `BUYER` | Chỉ dữ liệu của mình |

## 10. Xử lý

### 10.1 Các bước

1. Đọc checkout, kiểm tra trạng thái và hạn.
2. Thêm `t_payment` trạng thái `PENDING`. `id` của nó là mã giao dịch gửi cho cổng, nên mỗi lần trả là một mã riêng.
3. Gọi port `PaymentGateway.createUrl()`. VNPay chỉ cần ký chuỗi, không phải gọi mạng.

Số tiền gửi VNPay là số đồng **nhân 100**. Hạn của cổng đặt bằng `expires_at`, theo giờ GMT+7.

### 10.2 Transaction và khóa

Một câu INSERT.

### 10.3 Bảng đọc và ghi

| Bảng         | Thao tác | Điều kiện                                     |
| ------------ | -------- | --------------------------------------------- |
| `t_checkout` | SELECT   | `id`, `user_id`, qua `ordering`               |
| `t_payment`  | INSERT   | `status = PENDING`, `amount` chép từ checkout |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Log `payment.created`. Không log URL, vì có chữ ký.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

VNPay sandbox. Khóa ký lấy từ biến môi trường.

## 13. Ghi chú test

Chưa có test case riêng.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
