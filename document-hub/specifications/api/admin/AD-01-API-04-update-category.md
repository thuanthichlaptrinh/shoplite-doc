# AD-01-API-04: Sửa danh mục

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-01-API-04 |
| Khu vực    | admin        |
| Trạng thái | Đã làm       |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung                             |
| ------- | ---------- | ------------------------------------ |
| v1.0    | 2027-01-01 | Bản đầu tiên, viết theo code đang có |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                           |
| ------------------- | -------------------------------------------------- |
| Màn hình dùng       | [AD-01](../../screen/admin/AD-01-category-list.md) |
| Module / bảng chính | `catalog` / `mst_category`                         |
| Loại                | Ghi                                                |
| Idempotency         | Không áp dụng. Gửi lại sẽ bị `lock_version` chặn   |
| Chống ghi đè        | `lock_version`                                     |

### 3.2 Mô tả

Thay toàn bộ tên, slug và danh mục cha của một danh mục, rồi trả bản ghi mới.

## 4. Endpoint

### 4.1 Endpoint

```http
PUT /api/v1/admin/categories/{id}
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

| Tên  | Kiểu    | Mô tả            |
| ---- | ------- | ---------------- |
| `id` | integer | Danh mục cần sửa |

### 4.4 Query parameter

Không áp dụng.

## 5. Request body

### 5.1 Ví dụ

```json
{
  "name": "Điện thoại",
  "slug": "dien-thoai",
  "parent_id": 1,
  "lock_version": 0
}
```

### 5.2 Định nghĩa trường

| Trường         | Cột DB         | Kiểu    | Bắt buộc | Cho null | Quy tắc                                                                      |
| -------------- | -------------- | ------- | -------- | -------- | ---------------------------------------------------------------------------- |
| `name`         | `name`         | string  | Có       | Không    | Tối đa 100; bỏ khoảng trắng hai đầu; không rỗng                              |
| `slug`         | `slug`         | string  | Có       | Không    | Tối đa 120; `^[a-z0-9]+(-[a-z0-9]+)*$`                                       |
| `parent_id`    | `parent_id`    | integer | Có       | Có       | Từ 1. `null` là danh mục gốc. Thiếu trường thì báo lỗi, không tự hiểu là gốc |
| `lock_version` | `lock_version` | integer | Có       | Không    | Từ 0. Đúng số đã đọc lúc mở form                                             |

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
    "id": 2,
    "parent_id": 1,
    "name": "Điện thoại",
    "slug": "dien-thoai",
    "lock_version": 1,
    "created_at": "2027-01-01T10:12:02.854Z",
    "updated_at": "2027-01-01T11:00:00.000Z"
  }
}
```

### 6.2 Định nghĩa trường

Giống một phần tử `data[]` của [AD-01-API-01, mục 6.2](AD-01-API-01-list-categories.md#62-định-nghĩa-trường). `lock_version` đã tăng thêm 1.

### 6.3 Mã lỗi

| Status | `code`                      | Khi nào                                                          | `field` / `message_key`                   | Frontend xử lý               |
| ------ | --------------------------- | ---------------------------------------------------------------- | ----------------------------------------- | ---------------------------- |
| 400    | `BAD_REQUEST`               | `id` không phải số nguyên từ 1 tới 2.147.483.647, hoặc JSON hỏng | -                                         | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`                 | Danh mục không tồn tại hoặc đã xóa                               | -                                         | Thông báo, tải lại danh sách |
| 409    | `DB_OPTIMISTIC_LOCK_FAILED` | `lock_version` đã cũ                                             | `lock_version` / `optimistic_lock`        | Thông báo, tải lại danh sách |
| 422    | `VALIDATION_FAILED`         | Sai quy tắc 5.2 hoặc có trường lạ                                | Tên trường / `validation.*`               | Lỗi dưới ô                   |
| 422    | `VALIDATION_FAILED`         | Slug đã có ở danh mục khác                                       | `slug` / `validation.unique`              | Lỗi dưới ô                   |
| 422    | `BUSINESS_RULE_CONFLICT`    | Danh mục cha không tồn tại hoặc đã xóa                           | `parent_id` / `business.parent_not_found` | Lỗi dưới ô                   |
| 422    | `BUSINESS_RULE_CONFLICT`    | Chuyển vào chính nó hoặc con cháu                                | `parent_id` / `business.category_cycle`   | Lỗi dưới ô                   |

## 7. Validation

| Bước | Kiểm tra                                                              | Lỗi trả về              |
| ---- | --------------------------------------------------------------------- | ----------------------- |
| 1    | Quy tắc từng trường ở 5.2                                             | 422 `VALIDATION_FAILED` |
| 2    | Danh mục tồn tại                                                      | 404                     |
| 3    | Danh mục cha tồn tại                                                  | 422 `parent_not_found`  |
| 4    | Không tạo vòng                                                        | 422 `category_cycle`    |
| 5    | `lock_version` khớp và slug chưa dùng, kiểm tra ngay trong câu UPDATE | 409 hoặc 422 `unique`   |

## 8. Quy tắc nghiệp vụ

| Mã                                                    | Áp dụng thế nào ở API này |
| ----------------------------------------------------- | ------------------------- |
| [CAT-01 → CAT-04](../../business-rules/01-catalog.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                                                      | Phạm vi dữ liệu       |
| ------------------------------------------------------------ | --------------------- |
| Nhân viên có quyền `category.manage` (từ M2, hiện chưa chặn) | Mọi danh mục chưa xóa |

## 10. Xử lý

### 10.1 Các bước

Khóa cây **trước** khi đọc, rồi mới kiểm tra và ghi. Đọc trước khi khóa thì hai lần chuyển ngược nhau có thể cùng lọt qua bước kiểm tra vòng.

### 10.2 Transaction và khóa

Một transaction cho cả mục 7 (bước 2 tới 5). Advisory lock của cây danh mục, tự nhả khi transaction kết thúc.

### 10.3 Bảng đọc và ghi

| Bảng           | Thao tác                          | Điều kiện                                       |
| -------------- | --------------------------------- | ----------------------------------------------- |
| `mst_category` | SELECT cả cây (`id`, `parent_id`) | `deleted_at IS NULL`                            |
| `mst_category` | UPDATE, `lock_version + 1`        | `id`, `lock_version` khớp, `deleted_at IS NULL` |

### 10.4 Việc làm sau commit

Không áp dụng. Khi có cache danh mục (M5) thì xóa cache ở đây.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Từ M2 ghi `updated_by`. Không có bảng lịch sử riêng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-CAT-005 → TC-CAT-009.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
