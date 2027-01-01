# NOTI-API-03: Đánh dấu đọc hết

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | NOTI-API-03  |
| Khu vực    | notification |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                          |
| ------------------- | ------------------------------------------------- |
| Màn hình dùng       | [BU-11](../../screen/buyer/BU-11-notification.md) |
| Module / bảng chính | `t_notification`, module chưa chốt                |
| Loại                | Ghi                                               |
| Idempotency         | Tự nhiên                                          |
| Chống ghi đè        | Không áp dụng                                     |

### 3.2 Mô tả

Đánh dấu đã đọc mọi thông báo **tới thông báo mới nhất người dùng đang thấy**.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/notifications/read-all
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
{ "audience": "BUYER", "up_to_id": 300 }
```

### 5.2 Định nghĩa trường

| Trường     | Cột DB     | Kiểu    | Bắt buộc | Cho null | Quy tắc                      |
| ---------- | ---------- | ------- | -------- | -------- | ---------------------------- |
| `audience` | `audience` | string  | Có       | Không    | `BUYER`, `SELLER`            |
| `up_to_id` | `id`       | integer | Có       | Không    | Thông báo mới nhất đang hiện |

### 5.3 Enum

Không áp dụng.

### 5.4 Upload file

Không áp dụng.

## 6. Response

### 6.1 Thành công

`204`, không có nội dung.

### 6.2 Định nghĩa trường

Không áp dụng.

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                           | `field` / `message_key`     | Frontend xử lý      |
| ------ | ------------------- | --------------------------------- | --------------------------- | ------------------- |
| 400    | `BAD_REQUEST`       | JSON hỏng                         | -                           | Thông báo lỗi chung |
| 422    | `VALIDATION_FAILED` | Sai quy tắc 5.2 hoặc có trường lạ | Tên trường / `validation.*` | Lỗi dưới ô          |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

Không áp dụng.

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò            | Phạm vi dữ liệu        |
| ------------------ | ---------------------- |
| Người đã đăng nhập | Chỉ thông báo của mình |

## 10. Xử lý

### 10.1 Các bước

Không có `up_to_id` thì thông báo tới đúng lúc bấm cũng bị đánh dấu đã đọc, dù người dùng chưa từng thấy.

### 10.2 Transaction và khóa

Một câu UPDATE.

### 10.3 Bảng đọc và ghi

| Bảng             | Thao tác         | Điều kiện                                                  |
| ---------------- | ---------------- | ---------------------------------------------------------- |
| `t_notification` | UPDATE `read_at` | `user_id`, `audience`, `id <= up_to_id`, `read_at IS NULL` |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Chưa có test case riêng.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
