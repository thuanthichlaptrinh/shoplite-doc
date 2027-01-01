# SE-03-API-03: Đăng bán

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | SE-03-API-03 |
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
| Idempotency         | Tự nhiên: đang đăng bán thì trả 200                                                                    |
| Chống ghi đè        | Điều kiện trạng thái                                                                                   |

### 3.2 Mô tả

Chuyển bản nháp sang đăng bán, sau khi kiểm tra đủ điều kiện.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/seller/products/{id}/publish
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

`200`. Trả sản phẩm như [SE-04-API-01](SE-04-API-01-get-product.md), `status` là `PUBLISHED`.

### 6.2 Định nghĩa trường

Không áp dụng.

### 6.3 Mã lỗi

| Status | `code`                   | Khi nào                                          | `field` / `message_key`              | Frontend xử lý               |
| ------ | ------------------------ | ------------------------------------------------ | ------------------------------------ | ---------------------------- |
| 400    | `BAD_REQUEST`            | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                                    | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`              | Không tồn tại, hoặc ngoài phạm vi ở mục 9        | -                                    | Thông báo, tải lại danh sách |
| 422    | `BUSINESS_RULE_CONFLICT` | Chưa có ảnh                                      | `images` / `business.image_required` | Lỗi ở ô ảnh                  |
| 422    | `BUSINESS_RULE_CONFLICT` | Không có biến thể nào đang bật bán               | `id` / `business.variant_required`   | Thông báo nổi                |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                       | Áp dụng thế nào ở API này                                        |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| [PRD-15](../../business-rules/01-catalog.md)                                             | Kiểm tra ở `domain`, báo **mọi** điều kiện thiếu trong một lần   |
| [PRD-14](../../business-rules/01-catalog.md), [SHOP-05](../../business-rules/03-shop.md) | Bị ẩn hoặc shop bị khóa vẫn đăng được, nhưng người mua chưa thấy |

### 8.1 Chuyển trạng thái

| Trạng thái hiện tại | Hành động | Trạng thái mới |
| ------------------- | --------- | -------------- |
| `DRAFT`             | Đăng bán  | `PUBLISHED`    |
| `PUBLISHED`         | Ngừng bán | `DRAFT`        |

## 9. Phân quyền

| Vai trò  | Phạm vi dữ liệu                                                              |
| -------- | ---------------------------------------------------------------------------- |
| `SELLER` | Chỉ dữ liệu của shop mình. Shop lấy từ người đăng nhập, không nhận `shop_id` |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Một transaction, khóa dòng sản phẩm `FOR UPDATE` trước khi kiểm tra ảnh và biến thể. Nếu không, người khác có thể xóa ảnh cuối cùng ngay sau khi kiểm tra.

### 10.3 Bảng đọc và ghi

| Bảng                                       | Thao tác                             | Điều kiện       |
| ------------------------------------------ | ------------------------------------ | --------------- |
| `mst_product`                              | SELECT … FOR UPDATE, UPDATE `status` | `id`, `shop_id` |
| `mst_product_variant`, `mst_product_image` | Đếm                                  | `product_id`    |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Cần thử: nháp không ảnh bị từ chối; đăng bán xong thấy ngay ở BU-13.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
