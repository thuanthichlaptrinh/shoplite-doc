# AD-02-API-05: Xóa sản phẩm

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-02-API-05 |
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
| Loại                | Ghi, xóa mềm                                      |
| Idempotency         | Không áp dụng. Gửi lại nhận 404                   |
| Chống ghi đè        | `lock_version` trên query                         |

### 3.2 Mô tả

Xóa mềm một sản phẩm. Slug của nó dùng lại được ngay. Gỡ ở M3.

## 4. Endpoint

### 4.1 Endpoint

```http
DELETE /api/v1/admin/products/{id}?lock_version={n}
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

| Tên  | Kiểu    | Mô tả            |
| ---- | ------- | ---------------- |
| `id` | integer | Sản phẩm cần xóa |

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

| Status | `code`                      | Khi nào                                          | `field` / `message_key`            | Frontend xử lý               |
| ------ | --------------------------- | ------------------------------------------------ | ---------------------------------- | ---------------------------- |
| 400    | `BAD_REQUEST`               | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                                  | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`                 | Không tồn tại hoặc đã xóa                        | -                                  | Thông báo, tải lại danh sách |
| 409    | `DB_OPTIMISTIC_LOCK_FAILED` | `lock_version` đã cũ                             | `lock_version` / `optimistic_lock` | Thông báo, tải lại danh sách |
| 422    | `VALIDATION_FAILED`         | Thiếu hoặc sai `lock_version`                    | `lock_version` / `validation.*`    | Thông báo lỗi chung          |

## 7. Validation

| Bước | Kiểm tra                                            | Lỗi trả về              |
| ---- | --------------------------------------------------- | ----------------------- |
| 1    | `lock_version` hợp lệ                               | 422 `VALIDATION_FAILED` |
| 2    | Sản phẩm tồn tại                                    | 404                     |
| 3    | `lock_version` khớp, kiểm tra ngay trong câu UPDATE | 409                     |

## 8. Quy tắc nghiệp vụ

Không áp dụng.

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                             | Phạm vi dữ liệu       |
| ----------------------------------- | --------------------- |
| Nhân viên có quyền `product.manage` | Mọi sản phẩm chưa xóa |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Một transaction cho bước 2 và 3.

### 10.3 Bảng đọc và ghi

| Bảng          | Thao tác                                | Điều kiện                                       |
| ------------- | --------------------------------------- | ----------------------------------------------- |
| `mst_product` | SELECT                                  | `id`, `deleted_at IS NULL`                      |
| `mst_product` | UPDATE `deleted_at`, `lock_version + 1` | `id`, `lock_version` khớp, `deleted_at IS NULL` |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Từ M2 ghi `updated_by`. Không có bảng lịch sử riêng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Có feature test trong `product.spec.ts` của `shoplite-api`: xóa rồi thêm lại cùng slug.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
