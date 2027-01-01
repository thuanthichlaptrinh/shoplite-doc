# SE-08-API-02: Tạo voucher

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | SE-08-API-02 |
| Khu vực    | seller       |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                           |
| ------------------- | -------------------------------------------------- |
| Màn hình dùng       | [SE-08](../../screen/seller/SE-08-voucher.md)      |
| Module / bảng chính | `mst_voucher`, `t_voucher_usage`, module chưa chốt |
| Loại                | Ghi                                                |
| Idempotency         | Không cần key. Gửi lại bị trùng `code` chặn        |
| Chống ghi đè        | Không áp dụng                                      |

### 3.2 Mô tả

Tạo voucher cho shop của mình.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/seller/vouchers
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

Không áp dụng.

## 5. Request body

### 5.1 Ví dụ

```json
{
  "code": "MAY10",
  "discount_type": "PERCENT",
  "discount_value": 10,
  "max_discount": 50000,
  "min_order": 200000,
  "usage_limit": 100,
  "starts_at": "2027-01-01T00:00:00.000Z",
  "ends_at": "2027-01-31T16:59:59.000Z"
}
```

### 5.2 Định nghĩa trường

| Trường                 | Cột DB           | Kiểu     | Bắt buộc | Cho null | Quy tắc                                               |
| ---------------------- | ---------------- | -------- | -------- | -------- | ----------------------------------------------------- |
| `code`                 | `code`           | string   | Có       | Không    | 4 tới 20 ký tự `A-Z0-9`, duy nhất trong shop          |
| `discount_type`        | `discount_type`  | string   | Có       | Không    | Xem 5.3                                               |
| `discount_value`       | `discount_value` | integer  | Có       | Không    | `FIXED`: từ 1.000 đồng. `PERCENT`: 1 tới 90           |
| `max_discount`         | `max_discount`   | integer  | Có       | Có       | Bắt buộc có với `PERCENT`, phải là `null` với `FIXED` |
| `min_order`            | `min_order`      | integer  | Có       | Không    | Từ 0. Với `FIXED` phải không nhỏ hơn `discount_value` |
| `usage_limit`          | `usage_limit`    | integer  | Có       | Không    | 1 tới 1.000.000                                       |
| `starts_at`, `ends_at` | Cùng tên         | datetime | Có       | Không    | `ends_at` sau `starts_at` và sau hiện tại             |

### 5.3 Enum

| Trường          | Giá trị   | Ý nghĩa                     |
| --------------- | --------- | --------------------------- |
| `discount_type` | `FIXED`   | Giảm số tiền cố định        |
| `discount_type` | `PERCENT` | Giảm phần trăm, có mức trần |

### 5.4 Upload file

Không áp dụng.

## 6. Response

### 6.1 Thành công

`201`

```json
{
  "data": {
    "id": 20,
    "code": "MAY10",
    "discount_type": "PERCENT",
    "discount_value": 10,
    "max_discount": 50000,
    "min_order": 200000,
    "usage_limit": 100,
    "used_count": 12,
    "starts_at": "2027-01-01T00:00:00.000Z",
    "ends_at": "2027-01-31T16:59:59.000Z",
    "status": "RUNNING",
    "lock_version": 0
  }
}
```

### 6.2 Định nghĩa trường

Như một phần tử của [SE-08-API-01](SE-08-API-01-list-vouchers.md).

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                           | `field` / `message_key`      | Frontend xử lý      |
| ------ | ------------------- | --------------------------------- | ---------------------------- | ------------------- |
| 400    | `BAD_REQUEST`       | JSON hỏng                         | -                            | Thông báo lỗi chung |
| 422    | `VALIDATION_FAILED` | Sai quy tắc 5.2 hoặc có trường lạ | Tên trường / `validation.*`  | Lỗi dưới ô          |
| 422    | `VALIDATION_FAILED` | Mã đã có trong shop               | `code` / `validation.unique` | Lỗi dưới ô          |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

| Mã                                              | Áp dụng thế nào ở API này |
| ----------------------------------------------- | ------------------------- |
| [VOU-01](../../business-rules/06-engagement.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò  | Phạm vi dữ liệu                                                              |
| -------- | ---------------------------------------------------------------------------- |
| `SELLER` | Chỉ dữ liệu của shop mình. Shop lấy từ người đăng nhập, không nhận `shop_id` |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Một câu INSERT.

### 10.3 Bảng đọc và ghi

| Bảng          | Thao tác | Điều kiện                  |
| ------------- | -------- | -------------------------- |
| `mst_voucher` | INSERT   | Unique (`shop_id`, `code`) |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Ghi `created_by`.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Chưa có test case riêng.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                                       | Giả định đang dùng                                                                        |
| --- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 1   | Voucher áp cho một shop hay cả checkout? Bản phác thảo để ngỏ | Của một shop, chỉ giảm cho đơn của shop đó. Vì vậy không phải chia tiền giảm giữa các đơn |
