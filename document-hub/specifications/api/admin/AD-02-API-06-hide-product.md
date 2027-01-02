# AD-02-API-06: Ẩn sản phẩm

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-02-API-06 |
| Khu vực    | admin        |
| Trạng thái | Đã làm       |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung             |
| ------- | ---------- | -------------------- |
| v0.1    | 2027-01-01 | Bản đầu tiên         |
| v1.0    | 2027-01-02 | Sửa theo code đã làm |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                   |
| ------------------- | ---------------------------------------------------------- |
| Màn hình dùng       | [AD-02](../../screen/admin/AD-02-product-list.md)          |
| Module / bảng chính | `catalog` / `mst_product`                                  |
| Loại                | Đổi trạng thái                                             |
| Idempotency         | Tự nhiên: đã ẩn rồi thì trả 200, giữ nguyên `hidden_at` cũ |
| Chống ghi đè        | Điều kiện trạng thái                                       |

### 3.2 Mô tả

Ẩn một sản phẩm vi phạm khỏi người mua. Người bán vẫn thấy, kèm nhãn "Bị ẩn", và không tự bỏ ẩn được.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/admin/products/{id}/hide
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

`200`. Trả sản phẩm như một phần tử của [AD-02-API-01](AD-02-API-01-list-products.md), `is_hidden` là `true`.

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

| Mã                                           | Áp dụng thế nào ở API này                                                                             |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| [PRD-14](../../business-rules/01-catalog.md) | `hidden_at` tách khỏi `status`, nên bỏ ẩn thì sản phẩm về đúng trạng thái nháp hoặc đăng bán trước đó |

### 8.1 Chuyển trạng thái

| Trạng thái hiện tại | Hành động | Trạng thái mới |
| ------------------- | --------- | -------------- |
| Đang hiện           | Ẩn        | Bị ẩn          |
| Bị ẩn               | Hiện lại  | Đang hiện      |

## 9. Phân quyền

| Vai trò                               | Phạm vi dữ liệu |
| ------------------------------------- | --------------- |
| Nhân viên có quyền `product.moderate` | Toàn sàn        |

## 10. Xử lý

### 10.1 Các bước

Không tăng `lock_version`: người bán đang mở form sửa không bị mất công nhập chỉ vì admin ẩn sản phẩm.

### 10.2 Transaction và khóa

Một câu UPDATE.

### 10.3 Bảng đọc và ghi

| Bảng          | Thao tác           | Điều kiện                                       |
| ------------- | ------------------ | ----------------------------------------------- |
| `mst_product` | UPDATE `hidden_at` | `id`, `hidden_at IS NULL`, `deleted_at IS NULL` |

### 10.4 Việc làm sau commit

Xóa cache danh sách và gợi ý tìm kiếm (từ M5).

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Ghi `updated_by`.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-SHOP-004, TC-PRD-005. Cần thử thêm: món bị ẩn đang nằm trong giỏ thì không đặt được.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                      | Giả định đang dùng                    |
| --- | -------------------------------------------- | ------------------------------------- |
| 1   | Có cần lý do để người bán biết mà sửa không? | Chưa, giao diện hiện không có ô lý do |
