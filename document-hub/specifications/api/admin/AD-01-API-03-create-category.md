# AD-01-API-03: Thêm danh mục

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-01-API-03 |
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
| Idempotency         | Không áp dụng. Gửi lại sẽ bị chặn vì trùng `slug`  |
| Chống ghi đè        | Không áp dụng                                      |

### 3.2 Mô tả

Tạo một danh mục gốc hoặc danh mục con, rồi trả bản ghi vừa tạo.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/admin/categories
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
  "name": "Điện thoại",
  "slug": "dien-thoai",
  "parent_id": 1
}
```

### 5.2 Định nghĩa trường

| Trường      | Cột DB      | Kiểu    | Bắt buộc | Cho null | Quy tắc                                                                      |
| ----------- | ----------- | ------- | -------- | -------- | ---------------------------------------------------------------------------- |
| `name`      | `name`      | string  | Có       | Không    | Tối đa 100; bỏ khoảng trắng hai đầu; không rỗng                              |
| `slug`      | `slug`      | string  | Có       | Không    | Tối đa 120; `^[a-z0-9]+(-[a-z0-9]+)*$`                                       |
| `parent_id` | `parent_id` | integer | Có       | Có       | Từ 1. `null` là danh mục gốc. Thiếu trường thì báo lỗi, không tự hiểu là gốc |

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
    "id": 2,
    "parent_id": 1,
    "name": "Điện thoại",
    "slug": "dien-thoai",
    "lock_version": 0,
    "created_at": "2027-01-01T10:12:02.854Z",
    "updated_at": "2027-01-01T10:12:02.854Z"
  }
}
```

### 6.2 Định nghĩa trường

Giống một phần tử `data[]` của [AD-01-API-01, mục 6.2](AD-01-API-01-list-categories.md#62-định-nghĩa-trường).

### 6.3 Mã lỗi

| Status | `code`                   | Khi nào                                | `field` / `message_key`                   | Frontend xử lý      |
| ------ | ------------------------ | -------------------------------------- | ----------------------------------------- | ------------------- |
| 400    | `BAD_REQUEST`            | JSON hỏng                              | -                                         | Thông báo lỗi chung |
| 422    | `VALIDATION_FAILED`      | Sai quy tắc 5.2 hoặc có trường lạ      | Tên trường / `validation.*`               | Lỗi dưới ô          |
| 422    | `VALIDATION_FAILED`      | Slug đã có ở danh mục khác             | `slug` / `validation.unique`              | Lỗi dưới ô          |
| 422    | `BUSINESS_RULE_CONFLICT` | Danh mục cha không tồn tại hoặc đã xóa | `parent_id` / `business.parent_not_found` | Lỗi dưới ô          |

## 7. Validation

| Bước | Kiểm tra                                             | Lỗi trả về              |
| ---- | ---------------------------------------------------- | ----------------------- |
| 1    | Quy tắc từng trường ở 5.2                            | 422 `VALIDATION_FAILED` |
| 2    | Danh mục cha tồn tại                                 | 422 `parent_not_found`  |
| 3    | Slug chưa dùng, do unique index chặn ngay khi INSERT | 422 `unique`            |

## 8. Quy tắc nghiệp vụ

| Mã                                                    | Áp dụng thế nào ở API này |
| ----------------------------------------------------- | ------------------------- |
| [CAT-01 → CAT-03](../../business-rules/01-catalog.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                                                      | Phạm vi dữ liệu |
| ------------------------------------------------------------ | --------------- |
| Nhân viên có quyền `category.manage` (từ M2, hiện chưa chặn) | Không giới hạn  |

## 10. Xử lý

### 10.1 Các bước

Khóa cây **trước** khi kiểm tra danh mục cha. Nếu không, danh mục cha có thể bị xóa ngay sau khi kiểm tra.

### 10.2 Transaction và khóa

Một transaction cho bước 2 và 3. Advisory lock của cây danh mục, dùng chung với sửa và xóa.

### 10.3 Bảng đọc và ghi

| Bảng           | Thao tác                          | Điều kiện            |
| -------------- | --------------------------------- | -------------------- |
| `mst_category` | SELECT cả cây (`id`, `parent_id`) | `deleted_at IS NULL` |
| `mst_category` | INSERT                            | `lock_version = 0`   |

### 10.4 Việc làm sau commit

Không áp dụng. Khi có cache danh mục (M5) thì xóa cache ở đây.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Từ M2 ghi `created_by`, `updated_by`. Không có bảng lịch sử riêng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-CAT-001, TC-CAT-004, TC-CAT-009.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
