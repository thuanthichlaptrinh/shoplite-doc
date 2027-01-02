# AD-02-API-04: Sửa sản phẩm

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-02-API-04 |
| Khu vực    | admin        |
| Trạng thái | Đã gỡ ở M3   |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung                                    |
| ------- | ---------- | ------------------------------------------- |
| v0.1    | 2027-01-01 | Bản đầu tiên                                |
| v1.0    | 2027-01-01 | Sửa theo code đã làm                        |
| v1.1    | 2027-01-02 | Gỡ khỏi code, người bán tự quản lý sản phẩm |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                          |
| ------------------- | ------------------------------------------------- |
| Màn hình dùng       | [AD-02](../../screen/admin/AD-02-product-list.md) |
| Module / bảng chính | `catalog` / `mst_product`                         |
| Loại                | Ghi                                               |
| Idempotency         | Không áp dụng. Gửi lại sẽ bị `lock_version` chặn  |
| Chống ghi đè        | `lock_version`                                    |

### 3.2 Mô tả

Thay toàn bộ thông tin của một sản phẩm, rồi trả bản ghi mới. Gỡ ở M3.

## 4. Endpoint

### 4.1 Endpoint

```http
PUT /api/v1/admin/products/{id}
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

| Tên  | Kiểu    | Mô tả            |
| ---- | ------- | ---------------- |
| `id` | integer | Sản phẩm cần sửa |

### 4.4 Query parameter

Không áp dụng.

## 5. Request body

### 5.1 Ví dụ

```json
{
  "category_id": 2,
  "name": "Điện thoại Lite Mini pin 5000mAh",
  "slug": "dien-thoai-lite-mini-pin-5000mah",
  "description": "Màn hình 6.1 inch, sạc nhanh 20W.",
  "price": 3590000,
  "stock": 64,
  "lock_version": 0
}
```

### 5.2 Định nghĩa trường

Như [AD-02-API-03, mục 5.2](AD-02-API-03-create-product.md#52-định-nghĩa-trường), thêm `lock_version`: integer, bắt buộc, từ 0, đúng số đã đọc lúc mở form.

### 5.3 Enum

Không áp dụng.

### 5.4 Upload file

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{
  "data": {
    "id": 10,
    "category_id": 2,
    "category_name": "Điện thoại",
    "name": "Điện thoại Lite Mini pin 5000mAh",
    "slug": "dien-thoai-lite-mini-pin-5000mah",
    "description": "Màn hình 6.1 inch, sạc nhanh 20W.",
    "price": 3590000,
    "stock": 64,
    "lock_version": 1,
    "created_at": "2027-01-01T10:12:02.854Z",
    "updated_at": "2027-01-01T11:00:00.000Z"
  }
}
```

### 6.2 Định nghĩa trường

Giống [AD-02-API-02, mục 6.2](AD-02-API-02-get-product.md#62-định-nghĩa-trường). `lock_version` đã tăng thêm 1.

### 6.3 Mã lỗi

| Status | `code`                      | Khi nào                                                          | `field` / `message_key`                       | Frontend xử lý               |
| ------ | --------------------------- | ---------------------------------------------------------------- | --------------------------------------------- | ---------------------------- |
| 400    | `BAD_REQUEST`               | `id` không phải số nguyên từ 1 tới 2.147.483.647, hoặc JSON hỏng | -                                             | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`                 | Không tồn tại hoặc đã xóa                                        | -                                             | Thông báo, tải lại danh sách |
| 409    | `DB_OPTIMISTIC_LOCK_FAILED` | `lock_version` đã cũ                                             | `lock_version` / `optimistic_lock`            | Thông báo, tải lại danh sách |
| 422    | `VALIDATION_FAILED`         | Sai quy tắc 5.2 hoặc có trường lạ                                | Tên trường / `validation.*`                   | Lỗi dưới ô                   |
| 422    | `VALIDATION_FAILED`         | Slug đã có ở sản phẩm khác                                       | `slug` / `validation.unique`                  | Lỗi dưới ô                   |
| 422    | `BUSINESS_RULE_CONFLICT`    | Danh mục không tồn tại hoặc đã xóa                               | `category_id` / `business.category_not_found` | Lỗi dưới ô                   |

## 7. Validation

| Bước | Kiểm tra                                                              | Lỗi trả về               |
| ---- | --------------------------------------------------------------------- | ------------------------ |
| 1    | Quy tắc từng trường ở 5.2                                             | 422 `VALIDATION_FAILED`  |
| 2    | Sản phẩm tồn tại                                                      | 404                      |
| 3    | Danh mục tồn tại và chưa xóa                                          | 422 `category_not_found` |
| 4    | `lock_version` khớp và slug chưa dùng, kiểm tra ngay trong câu UPDATE | 409 hoặc 422 `unique`    |

## 8. Quy tắc nghiệp vụ

| Mã                                                    | Áp dụng thế nào ở API này |
| ----------------------------------------------------- | ------------------------- |
| [PRD-01 → PRD-04](../../business-rules/01-catalog.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                             | Phạm vi dữ liệu       |
| ----------------------------------- | --------------------- |
| Nhân viên có quyền `product.manage` | Mọi sản phẩm chưa xóa |

## 10. Xử lý

### 10.1 Các bước

Khóa danh mục như [AD-02-API-03, mục 10.1](AD-02-API-03-create-product.md#101-các-bước).

### 10.2 Transaction và khóa

Một transaction cho bước 2 tới 4.

### 10.3 Bảng đọc và ghi

| Bảng           | Thao tác                   | Điều kiện                                       |
| -------------- | -------------------------- | ----------------------------------------------- |
| `mst_product`  | SELECT                     | `id`, `deleted_at IS NULL`                      |
| `mst_category` | SELECT … FOR SHARE         | `id`, `deleted_at IS NULL`                      |
| `mst_product`  | UPDATE, `lock_version + 1` | `id`, `lock_version` khớp, `deleted_at IS NULL` |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Từ M2 ghi `updated_by`. Không có bảng lịch sử riêng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-PRD-001, TC-PRD-002, TC-PRD-004. Có feature test trong `product.spec.ts` của `shoplite-api`, gồm cả `lock_version` cũ.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                                                     | Giả định đang dùng                                        |
| --- | --------------------------------------------------------------------------- | --------------------------------------------------------- |
| 1   | Admin nhập tồn kho đè lên số hiện có, trong khi từ M4 đơn hàng cũng trừ kho | Chấp nhận ở M1, vì chưa có đơn hàng và API này bị gỡ ở M3 |
