# BU-09-API-01: Trạng thái thanh toán

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | BU-09-API-01 |
| Khu vực    | buyer        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                            |
| ------------------- | --------------------------------------------------- |
| Màn hình dùng       | [BU-09](../../screen/buyer/BU-09-payment-result.md) |
| Module / bảng chính | `ordering` / `t_checkout`, `t_order`                |
| Loại                | Đọc                                                 |
| Idempotency         | Không áp dụng                                       |
| Chống ghi đè        | Không áp dụng                                       |

### 3.2 Mô tả

Trả trạng thái thật của checkout. Màn kết quả hỏi API này, không tin tham số trên URL quay về từ cổng.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/buyer/checkouts/{id}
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

`200`

```json
{
  "data": {
    "id": 501,
    "status": "PENDING_PAYMENT",
    "payment_method": "ONLINE",
    "total": 488000,
    "expires_at": "2027-01-01T10:27:02.854Z",
    "server_time": "2027-01-01T10:15:00.000Z",
    "orders": [
      {
        "id": 1000,
        "code": "SL2701011000",
        "shop_name": "Tiệm Nhà Mây",
        "status": "PENDING_PAYMENT",
        "total": 488000
      }
    ]
  }
}
```

### 6.2 Định nghĩa trường

| Trường             | Cột DB    | Kiểu     | Cho null | Mô tả                                            |
| ------------------ | --------- | -------- | -------- | ------------------------------------------------ |
| `data.status`      | `status`  | string   | Không    | `PLACED`, `PENDING_PAYMENT`, `PAID`, `CANCELLED` |
| `data.server_time` | -         | datetime | Không    | Để đếm ngược đúng dù máy người dùng sai giờ      |
| `data.orders[]`    | `t_order` | array    | Không    | Như [BU-06-API-01](BU-06-API-01-place-order.md)  |

### 6.3 Mã lỗi

| Status | `code`        | Khi nào                                          | `field` / `message_key` | Frontend xử lý               |
| ------ | ------------- | ------------------------------------------------ | ----------------------- | ---------------------------- |
| 400    | `BAD_REQUEST` | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                       | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`   | Không tồn tại, hoặc ngoài phạm vi ở mục 9        | -                       | Thông báo, tải lại danh sách |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                           | Áp dụng thế nào ở API này       |
| -------------------------------------------- | ------------------------------- |
| [PAY-03](../../business-rules/05-payment.md) | Chỉ webhook mới đổi sang `PAID` |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò | Phạm vi dữ liệu      |
| ------- | -------------------- |
| `BUYER` | Chỉ dữ liệu của mình |

## 10. Xử lý

### 10.1 Các bước

Giao diện hỏi lại mỗi 2 giây, tối đa 30 giây, rồi chuyển sang nút "Kiểm tra lại".

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng                    | Thao tác | Điều kiện       |
| ----------------------- | -------- | --------------- |
| `t_checkout`, `t_order` | SELECT   | `id`, `user_id` |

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

Không có điểm chưa chốt.
