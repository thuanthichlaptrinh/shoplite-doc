# SE-08-API-01: Voucher của shop

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | SE-08-API-01 |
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
| Loại                | Đọc                                                |
| Idempotency         | Không áp dụng                                      |
| Chống ghi đè        | Không áp dụng                                      |

### 3.2 Mô tả

Trả voucher của shop, mới tạo trước.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/seller/vouchers
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

| Tên        | Kiểu    | Bắt buộc | Mặc định | Quy tắc                                   |
| ---------- | ------- | -------- | -------- | ----------------------------------------- |
| `page`     | integer | Không    | 1        | Từ 1                                      |
| `per_page` | integer | Không    | 20       | 1 tới 100                                 |
| `status`   | string  | Không    | -        | `UPCOMING`, `RUNNING`, `ENDED`, `STOPPED` |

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
  ],
  "meta": { "total": 25, "page": 1, "per_page": 20, "total_pages": 2 }
}
```

### 6.2 Định nghĩa trường

| Trường              | Cột DB                                       | Kiểu    | Cho null          | Mô tả                                                   |
| ------------------- | -------------------------------------------- | ------- | ----------------- | ------------------------------------------------------- |
| `data[].status`     | Tính từ `starts_at`, `ends_at`, `stopped_at` | string  | Không             | Không lưu, nên không cần tác vụ đổi trạng thái đúng giờ |
| `data[].used_count` | `used_count`                                 | integer | Không             | Trừ lại khi đơn bị hủy                                  |
| Các trường khác     | Cùng tên                                     | -       | `max_discount` có | Xem [SE-08-API-02](SE-08-API-02-create-voucher.md)      |

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                                  | `field` / `message_key`      | Frontend xử lý     |
| ------ | ------------------- | ---------------------------------------- | ---------------------------- | ------------------ |
| 422    | `VALIDATION_FAILED` | Query sai quy tắc 4.4 hoặc có tham số lạ | Tên tham số / `validation.*` | Hiện khung lỗi tải |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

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

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng          | Thao tác      | Điều kiện           |
| ------------- | ------------- | ------------------- |
| `mst_voucher` | SELECT, COUNT | `shop_id` và bộ lọc |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Chưa có test case riêng.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                                       | Giả định đang dùng                                                                        |
| --- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 1   | Voucher áp cho một shop hay cả checkout? Bản phác thảo để ngỏ | Của một shop, chỉ giảm cho đơn của shop đó. Vì vậy không phải chia tiền giảm giữa các đơn |
