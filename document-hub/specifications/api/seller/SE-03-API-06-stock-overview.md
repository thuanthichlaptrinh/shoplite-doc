# SE-03-API-06: Tình trạng tồn kho

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | SE-03-API-06 |
| Khu vực    | seller       |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                              |
| ------------------- | --------------------------------------------------------------------- |
| Màn hình dùng       | [SE-03](../../screen/seller/SE-03-product-list.md)                    |
| Module / bảng chính | `catalog` / `mst_product`, `mst_product_variant`, `mst_product_image` |
| Loại                | Đọc                                                                   |
| Idempotency         | Không áp dụng                                                         |
| Chống ghi đè        | Không áp dụng                                                         |

### 3.2 Mô tả

Trả giá trị tồn kho và số sản phẩm đủ hàng, sắp hết, hết hàng. Chỉ tính sản phẩm đang đăng bán và không bị ẩn.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/seller/products/stock-overview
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
{ "data": { "value": 185951000, "in_stock": 10, "low_stock": 0, "sold_out": 1 } }
```

### 6.2 Định nghĩa trường

| Trường                                             | Cột DB               | Kiểu    | Cho null | Mô tả                                                                        |
| -------------------------------------------------- | -------------------- | ------- | -------- | ---------------------------------------------------------------------------- |
| `data.value`                                       | Tổng `price × stock` | integer | Không    | Chỉ biến thể đang bật. Dùng `BIGINT` khi cộng, vì tổng có thể vượt `INTEGER` |
| `data.in_stock`, `data.low_stock`, `data.sold_out` | Đếm                  | integer | Không    | Theo tổng kho của sản phẩm: trên 5, từ 1 tới 5, bằng 0                       |

### 6.3 Mã lỗi

| Status                     | `code` | Khi nào | `field` / `message_key` | Frontend xử lý |
| -------------------------- | ------ | ------- | ----------------------- | -------------- |
| Chỉ có 401, 403, 500 chung | -      | -       | -                       | -              |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

Không áp dụng.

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

| Bảng                                 | Thao tác    | Điều kiện                                   |
| ------------------------------------ | ----------- | ------------------------------------------- |
| `mst_product`, `mst_product_variant` | Một câu gộp | `shop_id`, `PUBLISHED`, `hidden_at IS NULL` |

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

| #   | Câu hỏi          | Giả định đang dùng      |
| --- | ---------------- | ----------------------- |
| 1   | Ngưỡng "sắp hết" | 5, cố định cho mọi shop |
