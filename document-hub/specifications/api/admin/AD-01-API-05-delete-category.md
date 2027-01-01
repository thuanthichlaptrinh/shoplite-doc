# AD-01-API-05: Xóa danh mục

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-01-API-05 |
| Khu vực    | admin        |
| Trạng thái | Đã làm       |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung                                                               |
| ------- | ---------- | ---------------------------------------------------------------------- |
| v1.0    | 2027-01-01 | Bản đầu tiên, viết theo code đang có; phần sản phẩm (PRD-05) chưa code |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                           |
| ------------------- | -------------------------------------------------- |
| Màn hình dùng       | [AD-01](../../screen/admin/AD-01-category-list.md) |
| Module / bảng chính | `catalog` / `mst_category`                         |
| Loại                | Ghi, xóa mềm                                       |
| Idempotency         | Không áp dụng. Gửi lại nhận 404                    |
| Chống ghi đè        | `lock_version` trên query                          |

### 3.2 Mô tả

Xóa mềm một danh mục không còn danh mục con. Slug của nó dùng lại được ngay.

## 4. Endpoint

### 4.1 Endpoint

```http
DELETE /api/v1/admin/categories/{id}?lock_version={n}
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

| Tên  | Kiểu    | Mô tả            |
| ---- | ------- | ---------------- |
| `id` | integer | Danh mục cần xóa |

### 4.4 Query parameter

| Tên            | Kiểu    | Bắt buộc | Mặc định | Quy tắc                          |
| -------------- | ------- | -------- | -------- | -------------------------------- |
| `lock_version` | integer | Có       | -        | Từ 0. Đúng số đã đọc ở danh sách |

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`204`, không có nội dung.

### 6.2 Định nghĩa trường

Không áp dụng.

### 6.3 Mã lỗi

| Status | `code`                      | Khi nào                              | `field` / `message_key`                 | Frontend xử lý               |
| ------ | --------------------------- | ------------------------------------ | --------------------------------------- | ---------------------------- |
| 400    | `BAD_REQUEST`               | `id` không phải số                   | -                                       | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`                 | Không tồn tại hoặc đã xóa            | -                                       | Thông báo, tải lại danh sách |
| 409    | `DB_OPTIMISTIC_LOCK_FAILED` | `lock_version` đã cũ                 | `lock_version` / `optimistic_lock`      | Thông báo, tải lại danh sách |
| 422    | `VALIDATION_FAILED`         | Thiếu hoặc sai `lock_version`        | `lock_version` / `validation.*`         | Thông báo lỗi chung          |
| 422    | `BUSINESS_RULE_CONFLICT`    | Còn danh mục con                     | `id` / `business.category_has_children` | Thông báo nổi                |
| 422    | `BUSINESS_RULE_CONFLICT`    | **Chưa code.** Còn sản phẩm chưa xóa | `id` / `business.category_has_products` | Thông báo nổi                |

## 7. Validation

| Bước | Kiểm tra                                               | Lỗi trả về                  |
| ---- | ------------------------------------------------------ | --------------------------- |
| 1    | `lock_version` hợp lệ                                  | 422 `VALIDATION_FAILED`     |
| 2    | Danh mục tồn tại                                       | 404                         |
| 3    | Không còn danh mục con                                 | 422 `category_has_children` |
| 4    | **Chưa code (M1-API-07).** Không còn sản phẩm chưa xóa | 422 `category_has_products` |
| 5    | `lock_version` khớp, kiểm tra ngay trong câu UPDATE    | 409                         |

## 8. Quy tắc nghiệp vụ

| Mã                                           | Áp dụng thế nào ở API này |
| -------------------------------------------- | ------------------------- |
| [CAT-05](../../business-rules/01-catalog.md) | Áp dụng đầy đủ            |
| [PRD-05](../../business-rules/01-catalog.md) | Chờ bạn chốt, xem mục 14  |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                                                      | Phạm vi dữ liệu       |
| ------------------------------------------------------------ | --------------------- |
| Nhân viên có quyền `category.manage` (từ M2, hiện chưa chặn) | Mọi danh mục chưa xóa |

## 10. Xử lý

### 10.1 Các bước

Khi thêm bước 4, phải khóa dòng danh mục bằng `SELECT … FOR UPDATE` **trước** khi đếm sản phẩm. Đếm trước rồi mới khóa thì một sản phẩm đang được thêm cùng lúc sẽ lọt qua, và nằm trong danh mục đã xóa. Bên thêm sản phẩm giữ khóa `FOR SHARE`, xem [AD-02-API-03](AD-02-API-03-create-product.md).

### 10.2 Transaction và khóa

Một transaction cho bước 2 tới 5. Advisory lock của cây danh mục; từ M1-API-07 thêm khóa dòng danh mục.

### 10.3 Bảng đọc và ghi

| Bảng           | Thao tác                                   | Điều kiện                                       |
| -------------- | ------------------------------------------ | ----------------------------------------------- |
| `mst_category` | SELECT cả cây (`id`, `parent_id`)          | `deleted_at IS NULL`                            |
| `mst_product`  | Kiểm tra còn dòng nào không (từ M1-API-07) | `category_id`, `deleted_at IS NULL`             |
| `mst_category` | UPDATE `deleted_at`, `lock_version + 1`    | `id`, `lock_version` khớp, `deleted_at IS NULL` |

### 10.4 Việc làm sau commit

Không áp dụng. Khi có cache danh mục (M5) thì xóa cache ở đây.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Từ M2 ghi `updated_by`. Không có bảng lịch sử riêng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-CAT-010, TC-CAT-011, TC-PRD-003.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                                                   | Giả định đang dùng               |
| --- | ------------------------------------------------------------------------- | -------------------------------- |
| 1   | PRD-05: xóa danh mục còn sản phẩm thì sao? **Bạn chốt khi làm M1-API-07** | Chặn, giống khi còn danh mục con |
