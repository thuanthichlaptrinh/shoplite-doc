# BU-06-API-03: Voucher dùng được

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | BU-06-API-03 |
| Khu vực    | buyer        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                           |
| ------------------- | -------------------------------------------------- |
| Màn hình dùng       | [BU-06](../../screen/buyer/BU-06-checkout.md)      |
| Module / bảng chính | `mst_voucher`, `t_voucher_usage`, module chưa chốt |
| Loại                | Đọc                                                |
| Idempotency         | Không áp dụng                                      |
| Chống ghi đè        | Không áp dụng                                      |

### 3.2 Mô tả

Trả voucher của các shop có món đang chọn, kèm số tiền được giảm. Voucher chưa đủ điều kiện vẫn trả, có ghi lý do.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/buyer/vouchers
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

| Tên        | Kiểu   | Bắt buộc | Mặc định | Quy tắc                                                     |
| ---------- | ------ | -------- | -------- | ----------------------------------------------------------- |
| `item_ids` | string | Có       | -        | Các dòng giỏ đang chọn, cách nhau bằng dấu phẩy, tối đa 100 |

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{
  "data": [
    {
      "id": 20,
      "shop_id": 3,
      "code": "MAY10",
      "discount_type": "PERCENT",
      "discount_value": 10,
      "max_discount": 50000,
      "min_order": 200000,
      "ends_at": "2027-01-31T16:59:59.000Z",
      "is_usable": false,
      "reason": "MIN_ORDER",
      "discount": 0
    }
  ]
}
```

### 6.2 Định nghĩa trường

| Trường            | Cột DB        | Kiểu    | Cho null          | Mô tả                                                                                             |
| ----------------- | ------------- | ------- | ----------------- | ------------------------------------------------------------------------------------------------- |
| `data[].discount` | Tính          | integer | Không             | Số tiền giảm nếu dùng. Phần trăm thì làm tròn xuống, không quá `max_discount`, không quá tổng đơn |
| `data[].reason`   | Tính          | string  | Có                | `MIN_ORDER`, `USED_UP`, `null` khi dùng được                                                      |
| Các trường khác   | `mst_voucher` | -       | `max_discount` có | Như [SE-08-API-01](../seller/SE-08-API-01-list-vouchers.md)                                       |

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                                  | `field` / `message_key`      | Frontend xử lý     |
| ------ | ------------------- | ---------------------------------------- | ---------------------------- | ------------------ |
| 422    | `VALIDATION_FAILED` | Query sai quy tắc 4.4 hoặc có tham số lạ | Tên tham số / `validation.*` | Hiện khung lỗi tải |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                              | Áp dụng thế nào ở API này                                     |
| ----------------------------------------------- | ------------------------------------------------------------- |
| [VOU-01](../../business-rules/06-engagement.md) | Hàm tính giảm giá nằm ở `domain`, dùng chung với lúc đặt hàng |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò | Phạm vi dữ liệu      |
| ------- | -------------------- |
| `BUYER` | Chỉ dữ liệu của mình |

## 10. Xử lý

### 10.1 Các bước

Không giữ lượt ở bước này. Lượt chỉ bị trừ khi đặt: `UPDATE … SET used_count = used_count + 1 WHERE id = ? AND used_count < usage_limit`; 0 dòng nghĩa là vừa hết lượt, trả 409 `VOUCHER_USED_UP`.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng          | Thao tác | Điều kiện                                   |
| ------------- | -------- | ------------------------------------------- |
| `t_cart_item` | SELECT   | `id IN (…)`, giỏ của người gọi              |
| `mst_voucher` | SELECT   | `shop_id IN (…)`, đang trong hạn, chưa dừng |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Cần thử: lượt cuối cùng, 20 người đặt cùng lúc, đúng 1 người dùng được.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                                       | Giả định đang dùng                                                                        |
| --- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 1   | Voucher áp cho một shop hay cả checkout? Bản phác thảo để ngỏ | Của một shop, chỉ giảm cho đơn của shop đó. Vì vậy không phải chia tiền giảm giữa các đơn |
| 2   | Một người dùng một voucher nhiều lần được không?              | Được, tới khi hết lượt                                                                    |
