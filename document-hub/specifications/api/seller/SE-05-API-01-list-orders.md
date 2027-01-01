# SE-05-API-01: Đơn của shop

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | SE-05-API-01 |
| Khu vực    | seller       |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                                                     |
| ------------------- | -------------------------------------------------------------------------------------------- |
| Màn hình dùng       | [SE-05](../../screen/seller/SE-05-order-list.md), [SE-12](../../screen/seller/SE-12-chat.md) |
| Module / bảng chính | `ordering` / `t_order`                                                                       |
| Loại                | Đọc                                                                                          |
| Idempotency         | Không áp dụng                                                                                |
| Chống ghi đè        | Không áp dụng                                                                                |

### 3.2 Mô tả

Trả đơn của shop, mới nhất trước, lọc theo trạng thái, từ khóa và ngày đặt.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/seller/orders
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

| Tên          | Kiểu    | Bắt buộc | Mặc định | Quy tắc                                                                                                                |
| ------------ | ------- | -------- | -------- | ---------------------------------------------------------------------------------------------------------------------- |
| `page`       | integer | Không    | 1        | Từ 1                                                                                                                   |
| `per_page`   | integer | Không    | 20       | 1 tới 100                                                                                                              |
| `status`     | string  | Không    | -        | Một trong 6 trạng thái                                                                                                 |
| `keyword`    | string  | Không    | -        | Tối đa 100; bỏ khoảng trắng hai đầu; không phân biệt hoa thường. Khớp mã đơn, tên người mua, hoặc tên sản phẩm lúc mua |
| `from`, `to` | date    | Không    | -        | `YYYY-MM-DD`, tính cả hai đầu, theo giờ Việt Nam. `from` sau `to` thì 422                                              |
| `buyer_id`   | integer | Không    | -        | **Từ M6, nếu duyệt màn SE-12.** Chỉ đơn của người mua này                                                              |

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{
  "data": [
    {
      "id": 1000,
      "code": "SL2701011000",
      "status": "PENDING_CONFIRMATION",
      "…": "như SE-06-API-01"
    }
  ],
  "meta": { "total": 25, "page": 1, "per_page": 20, "total_pages": 2 }
}
```

### 6.2 Định nghĩa trường

Mỗi phần tử như `data` của [SE-06-API-01](SE-06-API-01-get-order.md), trừ `history`.

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                                  | `field` / `message_key`      | Frontend xử lý     |
| ------ | ------------------- | ---------------------------------------- | ---------------------------- | ------------------ |
| 422    | `VALIDATION_FAILED` | Query sai quy tắc 4.4 hoặc có tham số lạ | Tên tham số / `validation.*` | Hiện khung lỗi tải |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                         | Áp dụng thế nào ở API này        |
| ------------------------------------------ | -------------------------------- |
| [SHOP-06](../../business-rules/03-shop.md) | Luôn lọc theo shop của người gọi |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò  | Phạm vi dữ liệu                                                              |
| -------- | ---------------------------------------------------------------------------- |
| `SELLER` | Chỉ dữ liệu của shop mình. Shop lấy từ người đăng nhập, không nhận `shop_id` |

## 10. Xử lý

### 10.1 Các bước

Đổi ngày sang khoảng thời gian UTC trước khi truy vấn: `from` 01/01 là từ `2026-12-31T17:00:00Z`. So sánh `date(created_at)` sẽ vừa sai ngày vừa không dùng được index.

Index: (`shop_id`, `status`, `created_at DESC`, `id DESC`).

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng           | Thao tác      | Điều kiện                    |
| -------------- | ------------- | ---------------------------- |
| `t_order`      | SELECT, COUNT | `shop_id` và bộ lọc          |
| `t_order_item` | SELECT        | Các đơn trong trang, một câu |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Cần thử: đơn đặt lúc 00:30 giờ Việt Nam nằm đúng ngày; đơn của shop khác không lọt vào khi tìm theo mã.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
