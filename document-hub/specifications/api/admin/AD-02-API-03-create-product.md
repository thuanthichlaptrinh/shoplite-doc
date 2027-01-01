# AD-02-API-03: Thêm sản phẩm

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-02-API-03 |
| Khu vực    | admin        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                          |
| ------------------- | ------------------------------------------------- |
| Màn hình dùng       | [AD-02](../../screen/admin/AD-02-product-list.md) |
| Module / bảng chính | `catalog` / `mst_product`                         |
| Loại                | Ghi                                               |
| Idempotency         | Không áp dụng. Gửi lại sẽ bị chặn vì trùng `slug` |
| Chống ghi đè        | Không áp dụng                                     |

### 3.2 Mô tả

Tạo một sản phẩm với giá và tồn kho nằm ngay ở sản phẩm, rồi trả bản ghi vừa tạo. Gỡ ở M3, khi người bán tự đăng sản phẩm.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/admin/products
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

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
  "stock": 64
}
```

### 5.2 Định nghĩa trường

| Trường        | Cột DB        | Kiểu    | Bắt buộc | Cho null | Quy tắc                                         |
| ------------- | ------------- | ------- | -------- | -------- | ----------------------------------------------- |
| `category_id` | `category_id` | integer | Có       | Không    | Từ 1. Danh mục chưa xóa                         |
| `name`        | `name`        | string  | Có       | Không    | Tối đa 200; bỏ khoảng trắng hai đầu; không rỗng |
| `slug`        | `slug`        | string  | Có       | Không    | Tối đa 220; `^[a-z0-9]+(-[a-z0-9]+)*$`          |
| `description` | `description` | string  | Có       | Có       | Tối đa 5000. Để trống thì gửi `null`            |
| `price`       | `price`       | integer | Có       | Không    | 1 tới 2.147.483.647. Xem mục 14                 |
| `stock`       | `stock`       | integer | Có       | Không    | 0 tới 2.147.483.647                             |

### 5.3 Enum

Không áp dụng.

### 5.4 Upload file

Không áp dụng.

## 6. Response

### 6.1 Thành công

`201`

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
    "lock_version": 0,
    "created_at": "2027-01-01T10:12:02.854Z",
    "updated_at": "2027-01-01T10:12:02.854Z"
  }
}
```

### 6.2 Định nghĩa trường

Giống [AD-02-API-02, mục 6.2](AD-02-API-02-get-product.md#62-định-nghĩa-trường).

### 6.3 Mã lỗi

| Status | `code`                   | Khi nào                            | `field` / `message_key`                       | Frontend xử lý      |
| ------ | ------------------------ | ---------------------------------- | --------------------------------------------- | ------------------- |
| 400    | `BAD_REQUEST`            | JSON hỏng                          | -                                             | Thông báo lỗi chung |
| 422    | `VALIDATION_FAILED`      | Sai quy tắc 5.2 hoặc có trường lạ  | Tên trường / `validation.*`                   | Lỗi dưới ô          |
| 422    | `VALIDATION_FAILED`      | Slug đã có ở sản phẩm khác         | `slug` / `validation.unique`                  | Lỗi dưới ô          |
| 422    | `BUSINESS_RULE_CONFLICT` | Danh mục không tồn tại hoặc đã xóa | `category_id` / `business.category_not_found` | Lỗi dưới ô          |

## 7. Validation

| Bước | Kiểm tra                                             | Lỗi trả về               |
| ---- | ---------------------------------------------------- | ------------------------ |
| 1    | Quy tắc từng trường ở 5.2                            | 422 `VALIDATION_FAILED`  |
| 2    | Danh mục tồn tại và chưa xóa                         | 422 `category_not_found` |
| 3    | Slug chưa dùng, do unique index chặn ngay khi INSERT | 422 `unique`             |

## 8. Quy tắc nghiệp vụ

| Mã                                                    | Áp dụng thế nào ở API này |
| ----------------------------------------------------- | ------------------------- |
| [PRD-01 → PRD-04](../../business-rules/01-catalog.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                                     | Phạm vi dữ liệu |
| ------------------------------------------- | --------------- |
| Nhân viên có quyền `product.manage` (từ M2) | Không giới hạn  |

## 10. Xử lý

### 10.1 Các bước

Đọc danh mục bằng `SELECT … FOR SHARE`. Khóa này chặn việc xóa danh mục cho tới khi ghi xong sản phẩm, nhưng không chặn người khác cùng thêm sản phẩm vào danh mục đó. Khóa ngoại không đủ, vì danh mục chỉ xóa mềm.

### 10.2 Transaction và khóa

Một transaction cho bước 2 và 3.

### 10.3 Bảng đọc và ghi

| Bảng           | Thao tác           | Điều kiện                  |
| -------------- | ------------------ | -------------------------- |
| `mst_category` | SELECT … FOR SHARE | `id`, `deleted_at IS NULL` |
| `mst_product`  | INSERT             | `lock_version = 0`         |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Từ M2 ghi `created_by`, `updated_by`. Không có bảng lịch sử riêng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-PRD-001, TC-PRD-002, TC-PRD-004.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                                                    | Giả định đang dùng                   |
| --- | -------------------------------------------------------------------------- | ------------------------------------ |
| 1   | PRD-03: giá 0, giá âm, giá lẻ xử lý ra sao? **Bạn chốt khi làm M1-API-06** | Chỉ nhận số nguyên từ 1, sai thì 422 |
