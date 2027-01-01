# SE-03-API-04: Ngừng bán

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | SE-03-API-04 |
| Khu vực    | seller       |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                                                               |
| ------------------- | ------------------------------------------------------------------------------------------------------ |
| Màn hình dùng       | [SE-03](../../screen/seller/SE-03-product-list.md), [SE-04](../../screen/seller/SE-04-product-form.md) |
| Module / bảng chính | `catalog` / `mst_product`, `mst_product_variant`, `mst_product_image`                                  |
| Loại                | Đổi trạng thái                                                                                         |
| Idempotency         | Tự nhiên: đang là nháp thì trả 200                                                                     |
| Chống ghi đè        | Điều kiện trạng thái                                                                                   |

### 3.2 Mô tả

Đưa sản phẩm về bản nháp. Người mua không thấy nữa; đơn đã đặt vẫn giao bình thường.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/seller/products/{id}/unpublish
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

`200`. Trả sản phẩm như [SE-04-API-01](SE-04-API-01-get-product.md), `status` là `DRAFT`.

### 6.2 Định nghĩa trường

Không áp dụng.

### 6.3 Mã lỗi

| Status | `code`        | Khi nào                                          | `field` / `message_key` | Frontend xử lý               |
| ------ | ------------- | ------------------------------------------------ | ----------------------- | ---------------------------- |
| 400    | `BAD_REQUEST` | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                       | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`   | Không tồn tại, hoặc ngoài phạm vi ở mục 9        | -                       | Thông báo, tải lại danh sách |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                           | Áp dụng thế nào ở API này |
| -------------------------------------------- | ------------------------- |
| [PRD-14](../../business-rules/01-catalog.md) | Xem mô tả                 |

### 8.1 Chuyển trạng thái

| Trạng thái hiện tại | Hành động | Trạng thái mới |
| ------------------- | --------- | -------------- |
| `PUBLISHED`         | Ngừng bán | `DRAFT`        |

## 9. Phân quyền

| Vai trò  | Phạm vi dữ liệu                                                              |
| -------- | ---------------------------------------------------------------------------- |
| `SELLER` | Chỉ dữ liệu của shop mình. Shop lấy từ người đăng nhập, không nhận `shop_id` |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Một câu UPDATE.

### 10.3 Bảng đọc và ghi

| Bảng          | Thao tác        | Điều kiện                             |
| ------------- | --------------- | ------------------------------------- |
| `mst_product` | UPDATE `status` | `id`, `shop_id`, `deleted_at IS NULL` |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-SHOP-004.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
