# BU-14-API-01: Thông tin shop

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | BU-14-API-01 |
| Khu vực    | buyer        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                  |
| ------------------- | ----------------------------------------- |
| Màn hình dùng       | [BU-14](../../screen/buyer/BU-14-shop.md) |
| Module / bảng chính | `shop` / `mst_shop`                       |
| Loại                | Đọc                                       |
| Idempotency         | Không áp dụng                             |
| Chống ghi đè        | Không áp dụng                             |

### 3.2 Mô tả

Trả thông tin công khai của shop. Danh sách sản phẩm lấy bằng [BU-01-API-02](BU-01-API-02-list-products.md) với tham số `shop_id`.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/buyer/shops/{id}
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

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{
  "data": {
    "id": 3,
    "name": "Tiệm Nhà Mây",
    "description": "Đồ dùng hằng ngày.",
    "location": "Hà Nội",
    "product_count": 11,
    "rating": 4.7,
    "created_at": "2026-05-01T03:00:00.000Z"
  }
}
```

### 6.2 Định nghĩa trường

| Trường                                                     | Cột DB     | Kiểu    | Cho null | Mô tả                            |
| ---------------------------------------------------------- | ---------- | ------- | -------- | -------------------------------- |
| `data.id`, `name`, `description`, `location`, `created_at` | Cùng tên   | -       | Không    |                                  |
| `data.product_count`                                       | Đếm        | integer | Không    | Chỉ sản phẩm người mua thấy được |
| `data.rating`                                              | `t_review` | number  | Có       | **Từ M6**                        |

### 6.3 Mã lỗi

| Status | `code`        | Khi nào                                          | `field` / `message_key` | Frontend xử lý       |
| ------ | ------------- | ------------------------------------------------ | ----------------------- | -------------------- |
| 400    | `BAD_REQUEST` | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                       | Thông báo lỗi chung  |
| 404    | `NOT_FOUND`   | Không tồn tại hoặc bị khóa                       | -                       | Trang không tìm thấy |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                         | Áp dụng thế nào ở API này |
| ------------------------------------------ | ------------------------- |
| [SHOP-05](../../business-rules/03-shop.md) | Shop bị khóa trả 404      |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò | Phạm vi dữ liệu     |
| ------- | ------------------- |
| Khách   | Shop đang hoạt động |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng          | Thao tác | Điều kiện               |
| ------------- | -------- | ----------------------- |
| `mst_shop`    | SELECT   | `id`, `status = ACTIVE` |
| `mst_product` | COUNT    | `shop_id`               |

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

| #   | Câu hỏi                  | Giả định đang dùng                                 |
| --- | ------------------------ | -------------------------------------------------- |
| 1   | Màn BU-14 còn là đề xuất | Chỉ làm khi được duyệt, cùng với tham số `shop_id` |
