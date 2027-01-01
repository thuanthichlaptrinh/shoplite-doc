# SE-03-API-05: Số sản phẩm theo tab

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | SE-03-API-05 |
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

Trả số sản phẩm của từng tab, không đổi theo bộ lọc.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/seller/products/summary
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
{ "data": { "all": 14, "selling": 10, "sold_out": 1, "draft": 2, "hidden": 1 } }
```

### 6.2 Định nghĩa trường

| Trường   | Cột DB | Kiểu    | Cho null | Mô tả                                                                                                                 |
| -------- | ------ | ------- | -------- | --------------------------------------------------------------------------------------------------------------------- |
| `data.*` | Đếm    | integer | Không    | Cùng điều kiện với tab của [SE-03-API-01](SE-03-API-01-list-products.md). `selling + sold_out + draft + hidden = all` |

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

Điều kiện của từng tab viết một chỗ, dùng chung cho danh sách và cho số đếm, để hai nơi không bao giờ lệch nhau.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng                                 | Thao tác    | Điều kiện                       |
| ------------------------------------ | ----------- | ------------------------------- |
| `mst_product`, `mst_product_variant` | Một câu gộp | `shop_id`, `deleted_at IS NULL` |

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
