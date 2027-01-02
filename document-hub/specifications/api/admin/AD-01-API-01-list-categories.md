# AD-01-API-01: Danh sách danh mục

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-01-API-01 |
| Khu vực    | admin        |
| Trạng thái | Đã làm       |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung                                                  |
| ------- | ---------- | --------------------------------------------------------- |
| v1.0    | 2027-01-01 | Bản đầu tiên, viết theo code đang có                      |
| v1.1    | 2027-01-02 | Chặn `page` quá lớn; `%`, `_` trong từ khóa là chữ thường |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                               |
| ------------------- | ------------------------------------------------------ |
| Màn hình dùng       | [AD-01](../../screen/admin/AD-01-category-list.md)     |
| Module / bảng chính | `catalog` / `mst_category`                             |
| Loại                | Đọc                                                    |
| Idempotency         | Không áp dụng                                          |
| Chống ghi đè        | Không áp dụng. Trả `lock_version` để dùng khi sửa, xóa |

### 3.2 Mô tả

Trả danh sách phẳng các danh mục chưa xóa, có tìm kiếm và phân trang.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/admin/categories
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

| Tên        | Kiểu    | Bắt buộc | Mặc định | Quy tắc                                                                                                                               |
| ---------- | ------- | -------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `page`     | integer | Không    | 1        | Từ 1 tới 2.147.483.647                                                                                                                |
| `per_page` | integer | Không    | 20       | 1 tới 100                                                                                                                             |
| `keyword`  | string  | Không    | -        | Tối đa 100; bỏ khoảng trắng hai đầu; `%` và `_` là chữ thường; khớp một phần `name`, không phân biệt hoa thường, **có** phân biệt dấu |
| `sort`     | string  | Không    | `name`   | `name`, `-name`, `updated_at`, `-updated_at`. Bằng nhau thì theo `id` tăng dần                                                        |

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{
  "data": [
    {
      "id": 2,
      "parent_id": 1,
      "name": "Điện thoại",
      "slug": "dien-thoai",
      "lock_version": 0,
      "created_at": "2027-01-01T10:12:02.854Z",
      "updated_at": "2027-01-01T10:12:02.854Z"
    }
  ],
  "meta": { "total": 7, "page": 1, "per_page": 20, "total_pages": 1 }
}
```

### 6.2 Định nghĩa trường

| Trường                | Cột DB         | Kiểu     | Cho null | Mô tả                  |
| --------------------- | -------------- | -------- | -------- | ---------------------- |
| `data[].id`           | `id`           | integer  | Không    |                        |
| `data[].parent_id`    | `parent_id`    | integer  | Có       | `null` là danh mục gốc |
| `data[].name`         | `name`         | string   | Không    |                        |
| `data[].slug`         | `slug`         | string   | Không    |                        |
| `data[].lock_version` | `lock_version` | integer  | Không    | Gửi lại khi sửa, xóa   |
| `data[].created_at`   | `created_at`   | datetime | Không    |                        |
| `data[].updated_at`   | `updated_at`   | datetime | Không    |                        |

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                                  | `field` / `message_key`      | Frontend xử lý     |
| ------ | ------------------- | ---------------------------------------- | ---------------------------- | ------------------ |
| 422    | `VALIDATION_FAILED` | Query sai quy tắc 4.4 hoặc có tham số lạ | Tên tham số / `validation.*` | Hiện khung lỗi tải |

## 7. Validation

Chỉ có kiểm tra query ở 4.4.

## 8. Quy tắc nghiệp vụ

Không áp dụng.

## 9. Phân quyền

| Vai trò                            | Phạm vi dữ liệu       |
| ---------------------------------- | --------------------- |
| Nhân viên có quyền `category.view` | Mọi danh mục chưa xóa |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Không dùng. Danh sách và tổng số là hai câu truy vấn, có thể lệch nhau nếu dữ liệu đổi đúng lúc đó.

### 10.3 Bảng đọc và ghi

| Bảng           | Thao tác      | Điều kiện                                             |
| -------------- | ------------- | ----------------------------------------------------- |
| `mst_category` | SELECT, COUNT | `deleted_at IS NULL`, và `name` chứa `keyword` nếu có |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-CAT-002, TC-CAT-003.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
