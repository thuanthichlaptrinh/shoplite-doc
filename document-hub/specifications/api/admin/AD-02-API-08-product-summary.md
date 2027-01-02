# AD-02-API-08: Số liệu sản phẩm

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-02-API-08 |
| Khu vực    | admin        |
| Trạng thái | Đã làm       |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung             |
| ------- | ---------- | -------------------- |
| v0.1    | 2027-01-01 | Bản đầu tiên         |
| v1.0    | 2027-01-02 | Sửa theo code đã làm |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                          |
| ------------------- | ------------------------------------------------- |
| Màn hình dùng       | [AD-02](../../screen/admin/AD-02-product-list.md) |
| Module / bảng chính | `catalog` / `mst_product`                         |
| Loại                | Đọc                                               |
| Idempotency         | Không áp dụng                                     |
| Chống ghi đè        | Không áp dụng                                     |

### 3.2 Mô tả

Trả các con số cho thẻ số liệu và tab. Không đổi theo bộ lọc.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/admin/products/summary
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
{ "data": { "all": 28, "visible": 25, "hidden": 3, "sold_out": 2 } }
```

### 6.2 Định nghĩa trường

| Trường                        | Cột DB           | Kiểu    | Cho null | Mô tả                                                                                            |
| ----------------------------- | ---------------- | ------- | -------- | ------------------------------------------------------------------------------------------------ |
| `data.all`                    | Đếm              | integer | Không    | Chưa xóa                                                                                         |
| `data.visible`, `data.hidden` | Theo `hidden_at` | integer | Không    | Cộng lại bằng `all`. `visible` là không bị quản trị ẩn, gồm cả bản nháp và hàng của shop bị khóa |
| `data.sold_out`               | Đếm              | integer | Không    | Đang hiện và tổng tồn kho các biến thể đang bán bằng 0                                           |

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

| Vai trò                           | Phạm vi dữ liệu |
| --------------------------------- | --------------- |
| Nhân viên có quyền `product.view` | Toàn sàn        |

## 10. Xử lý

### 10.1 Các bước

Tính bằng một câu `COUNT(*) FILTER (WHERE …)`, không gọi bốn câu riêng.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng                                 | Thao tác   | Điều kiện            |
| ------------------------------------ | ---------- | -------------------- |
| `mst_product`, `mst_product_variant` | SELECT gộp | `deleted_at IS NULL` |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Có feature test trong `product.spec.ts` của `shoplite-api`.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
