# SE-03-API-02: Xóa sản phẩm

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | SE-03-API-02 |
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
| Loại                | Ghi, xóa mềm                                                                                           |
| Idempotency         | Gửi lại nhận 404                                                                                       |
| Chống ghi đè        | `lock_version` trên query                                                                              |

### 3.2 Mô tả

Xóa mềm sản phẩm. Đơn cũ không bị ảnh hưởng vì đã chép lại tên và giá; giỏ hàng còn món này sẽ báo không còn bán.

## 4. Endpoint

### 4.1 Endpoint

```http
DELETE /api/v1/seller/products/{id}?lock_version={n}
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

| Tên  | Kiểu    | Mô tả                |
| ---- | ------- | -------------------- |
| `id` | integer | Bản ghi cần thao tác |

### 4.4 Query parameter

| Tên            | Kiểu    | Bắt buộc | Mặc định | Quy tắc |
| -------------- | ------- | -------- | -------- | ------- |
| `lock_version` | integer | Có       | -        | Từ 0    |

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`204`, không có nội dung.

### 6.2 Định nghĩa trường

Không áp dụng.

### 6.3 Mã lỗi

| Status | `code`                      | Khi nào                                          | `field` / `message_key`            | Frontend xử lý               |
| ------ | --------------------------- | ------------------------------------------------ | ---------------------------------- | ---------------------------- |
| 400    | `BAD_REQUEST`               | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                                  | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`                 | Không tồn tại, hoặc ngoài phạm vi ở mục 9        | -                                  | Thông báo, tải lại danh sách |
| 409    | `DB_OPTIMISTIC_LOCK_FAILED` | `lock_version` đã cũ                             | `lock_version` / `optimistic_lock` | Thông báo, tải lại dữ liệu   |
| 422    | `VALIDATION_FAILED`         | Sai quy tắc 5.2 hoặc có trường lạ                | Tên trường / `validation.*`        | Lỗi dưới ô                   |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                            | Áp dụng thế nào ở API này              |
| --------------------------------------------- | -------------------------------------- |
| [PRD-10](../../business-rules/01-catalog.md)  | Sản phẩm của shop khác trả 404         |
| [ORD-08](../../business-rules/04-ordering.md) | Vì vậy xóa mềm được cả sản phẩm đã bán |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò  | Phạm vi dữ liệu                                                              |
| -------- | ---------------------------------------------------------------------------- |
| `SELLER` | Chỉ dữ liệu của shop mình. Shop lấy từ người đăng nhập, không nhận `shop_id` |

## 10. Xử lý

### 10.1 Các bước

SKU được giải phóng cùng sản phẩm: unique index của SKU chỉ tính biến thể chưa xóa.

### 10.2 Transaction và khóa

Một transaction: đánh dấu xóa sản phẩm và các biến thể.

### 10.3 Bảng đọc và ghi

| Bảng                  | Thao tác            | Điều kiện                       |
| --------------------- | ------------------- | ------------------------------- |
| `mst_product`         | UPDATE `deleted_at` | `id`, `shop_id`, `lock_version` |
| `mst_product_variant` | UPDATE `deleted_at` | `product_id`                    |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-SHOP-001.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                                   | Giả định đang dùng                                  |
| --- | --------------------------------------------------------- | --------------------------------------------------- |
| 1   | Thiết kế database ghi "sản phẩm đã bán thì ẩn, không xóa" | Xóa mềm đã thỏa: dòng vẫn còn cho đơn cũ tham chiếu |
