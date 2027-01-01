# SE-08-API-03: Sửa voucher

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | SE-08-API-03 |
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
| Idempotency         | Không áp dụng                                      |
| Chống ghi đè        | `lock_version`                                     |

### 3.2 Mô tả

Sửa voucher chưa bắt đầu. Đã chạy rồi thì không sửa được, vì người mua đã thấy điều kiện cũ; muốn đổi thì dừng và tạo mới.

## 4. Endpoint

### 4.1 Endpoint

```http
PUT /api/v1/seller/vouchers/{id}
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

| Tên  | Kiểu    | Mô tả                |
| ---- | ------- | -------------------- |
| `id` | integer | Bản ghi cần thao tác |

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
  "ends_at": "2027-01-31T16:59:59.000Z",
  "lock_version": 0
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
| `lock_version`         | `lock_version`   | integer  | Có       | Không    | Đúng số đã đọc                                        |

### 5.3 Enum

| Trường          | Giá trị   | Ý nghĩa                     |
| --------------- | --------- | --------------------------- |
| `discount_type` | `FIXED`   | Giảm số tiền cố định        |
| `discount_type` | `PERCENT` | Giảm phần trăm, có mức trần |

### 5.4 Upload file

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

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
    "lock_version": 1
  }
}
```

### 6.2 Định nghĩa trường

Như một phần tử của [SE-08-API-01](SE-08-API-01-list-vouchers.md).

### 6.3 Mã lỗi

| Status | `code`                      | Khi nào                                          | `field` / `message_key`            | Frontend xử lý               |
| ------ | --------------------------- | ------------------------------------------------ | ---------------------------------- | ---------------------------- |
| 400    | `BAD_REQUEST`               | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                                  | Thông báo lỗi chung          |
| 400    | `BAD_REQUEST`               | JSON hỏng                                        | -                                  | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`                 | Không tồn tại, hoặc ngoài phạm vi ở mục 9        | -                                  | Thông báo, tải lại danh sách |
| 409    | `INVALID_STATE_TRANSITION`  | Trạng thái hiện tại không cho phép, xem mục 8.1  | -                                  | Thông báo, tải lại dữ liệu   |
| 409    | `DB_OPTIMISTIC_LOCK_FAILED` | `lock_version` đã cũ                             | `lock_version` / `optimistic_lock` | Thông báo, tải lại dữ liệu   |
| 422    | `VALIDATION_FAILED`         | Sai quy tắc 5.2 hoặc có trường lạ                | Tên trường / `validation.*`        | Lỗi dưới ô                   |
| 422    | `VALIDATION_FAILED`         | Mã đã có trong shop                              | `code` / `validation.unique`       | Lỗi dưới ô                   |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

| Mã                                              | Áp dụng thế nào ở API này |
| ----------------------------------------------- | ------------------------- |
| [VOU-01](../../business-rules/06-engagement.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

| Trạng thái hiện tại   | Hành động       | Trạng thái mới |
| --------------------- | --------------- | -------------- |
| `UPCOMING`            | Tới `starts_at` | `RUNNING`      |
| `UPCOMING`, `RUNNING` | Dừng            | `STOPPED`      |
| `RUNNING`             | Qua `ends_at`   | `ENDED`        |

## 9. Phân quyền

| Vai trò  | Phạm vi dữ liệu                                                              |
| -------- | ---------------------------------------------------------------------------- |
| `SELLER` | Chỉ dữ liệu của shop mình. Shop lấy từ người đăng nhập, không nhận `shop_id` |

## 10. Xử lý

### 10.1 Các bước

Kiểm tra "chưa bắt đầu" ngay trong câu UPDATE bằng `starts_at > now()`, theo giờ database.

### 10.2 Transaction và khóa

Một câu UPDATE.

### 10.3 Bảng đọc và ghi

| Bảng          | Thao tác | Điều kiện                                                                  |
| ------------- | -------- | -------------------------------------------------------------------------- |
| `mst_voucher` | UPDATE   | `id`, `shop_id`, `lock_version`, `starts_at > now()`, `stopped_at IS NULL` |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Ghi `updated_by`.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Chưa có test case riêng.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
