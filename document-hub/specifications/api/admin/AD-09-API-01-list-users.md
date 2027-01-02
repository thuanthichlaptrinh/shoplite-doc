# AD-09-API-01: Danh sách người dùng

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-09-API-01 |
| Khu vực    | admin        |
| Trạng thái | Đã làm       |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung                                                  |
| ------- | ---------- | --------------------------------------------------------- |
| v0.1    | 2027-01-01 | Bản đầu tiên                                              |
| v1.0    | 2027-01-01 | Sửa theo code đã làm                                      |
| v1.1    | 2027-01-02 | Chặn `page` quá lớn; `%`, `_` trong từ khóa là chữ thường |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                       |
| ------------------- | ---------------------------------------------- |
| Màn hình dùng       | [AD-09](../../screen/admin/AD-09-user-list.md) |
| Module / bảng chính | `identity` / `mst_user`, `mst_user_role`       |
| Loại                | Đọc                                            |
| Idempotency         | Không áp dụng                                  |
| Chống ghi đè        | Không áp dụng                                  |

### 3.2 Mô tả

Tìm người dùng theo tên, email, role, trạng thái.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/admin/users
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

| Tên        | Kiểu    | Bắt buộc | Mặc định      | Quy tắc                                                                                                                    |
| ---------- | ------- | -------- | ------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `page`     | integer | Không    | 1             | Từ 1 tới 2.147.483.647                                                                                                     |
| `per_page` | integer | Không    | 20            | 1 tới 100                                                                                                                  |
| `keyword`  | string  | Không    | -             | Tối đa 100; bỏ khoảng trắng hai đầu; `%` và `_` là chữ thường; không phân biệt hoa thường. Khớp một phần họ tên hoặc email |
| `role_id`  | integer | Không    | -             | Từ 1                                                                                                                       |
| `status`   | string  | Không    | -             | `ACTIVE`, `LOCKED`                                                                                                         |
| `sort`     | string  | Không    | `-created_at` | `full_name`, `created_at`, `last_login_at`, và thêm `-`. Bằng nhau thì theo `id`                                           |

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{
  "data": [{ "id": 12, "email": "nhanvien@example.com", "…": "như AD-09-API-02" }],
  "meta": { "total": 25, "page": 1, "per_page": 20, "total_pages": 2 }
}
```

### 6.2 Định nghĩa trường

Mỗi phần tử:

| Trường                                   | Cột DB                      | Kiểu     | Cho null | Mô tả                            |
| ---------------------------------------- | --------------------------- | -------- | -------- | -------------------------------- |
| `id`, `email`, `full_name`, `created_at` | Cùng tên                    | -        | Không    |                                  |
| `status`                                 | `status`                    | string   | Không    | `ACTIVE`, `LOCKED`               |
| `roles[]`                                | `mst_user_role`, `mst_role` | array    | Không    | Gồm cả `BUYER`, `SELLER`         |
| `must_change_password`                   | Cùng tên                    | boolean  | Không    | Đang dùng mật khẩu tạm           |
| `last_login_at`                          | Cùng tên                    | datetime | Có       | `null` là chưa đăng nhập lần nào |
| `lock_version`                           | Cùng tên                    | integer  | Không    | Gửi lại khi sửa, xóa             |

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                                  | `field` / `message_key`      | Frontend xử lý     |
| ------ | ------------------- | ---------------------------------------- | ---------------------------- | ------------------ |
| 422    | `VALIDATION_FAILED` | Query sai quy tắc 4.4 hoặc có tham số lạ | Tên tham số / `validation.*` | Hiện khung lỗi tải |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

Không áp dụng.

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                        | Phạm vi dữ liệu |
| ------------------------------ | --------------- |
| Nhân viên có quyền `user.view` | Toàn sàn        |

## 10. Xử lý

### 10.1 Các bước

Lấy trang người dùng, rồi lấy role của cả trang bằng một câu `WHERE user_id IN (…)`.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng                        | Thao tác      | Điều kiện                      |
| --------------------------- | ------------- | ------------------------------ |
| `mst_user`                  | SELECT, COUNT | `deleted_at IS NULL` và bộ lọc |
| `mst_user_role`, `mst_role` | SELECT        | Các người dùng trong trang     |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Có feature test trong `staff.spec.ts` của `shoplite-api`.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
