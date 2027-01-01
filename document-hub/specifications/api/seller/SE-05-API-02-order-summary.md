# SE-05-API-02: Số đơn theo trạng thái

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | SE-05-API-02 |
| Khu vực    | seller       |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                                 |
| ------------------- | ------------------------------------------------------------------------ |
| Màn hình dùng       | [SE-05](../../screen/seller/SE-05-order-list.md), menu của app người bán |
| Module / bảng chính | `ordering` / `t_order`                                                   |
| Loại                | Đọc                                                                      |
| Idempotency         | Không áp dụng                                                            |
| Chống ghi đè        | Không áp dụng                                                            |

### 3.2 Mô tả

Trả số đơn từng trạng thái, cho tab và số trên menu. Trạng thái không có đơn vẫn trả 0.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/seller/orders/summary
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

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
    "PENDING_PAYMENT": 1,
    "PENDING_CONFIRMATION": 6,
    "PROCESSING": 4,
    "SHIPPING": 6,
    "DELIVERED": 21,
    "CANCELLED": 4
  }
}
```

### 6.2 Định nghĩa trường

| Trường              | Cột DB        | Kiểu    | Cho null | Mô tả                             |
| ------------------- | ------------- | ------- | -------- | --------------------------------- |
| `data.<trạng thái>` | Đếm `t_order` | integer | Không    | Toàn thời gian, không theo bộ lọc |

### 6.3 Mã lỗi

| Status                     | `code` | Khi nào | `field` / `message_key` | Frontend xử lý |
| -------------------------- | ------ | ------- | ----------------------- | -------------- |
| Chỉ có 401, 403, 500 chung | -      | -       | -                       | -              |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                         | Áp dụng thế nào ở API này |
| ------------------------------------------ | ------------------------- |
| [SHOP-06](../../business-rules/03-shop.md) | Chỉ đơn của shop mình     |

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

| Bảng      | Thao tác                  | Điều kiện |
| --------- | ------------------------- | --------- |
| `t_order` | COUNT … GROUP BY `status` | `shop_id` |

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
