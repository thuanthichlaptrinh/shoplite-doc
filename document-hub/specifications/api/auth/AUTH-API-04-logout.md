# AUTH-API-04: Đăng xuất

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung    |
| ---------- | ----------- |
| API ID     | AUTH-API-04 |
| Khu vực    | auth        |
| Trạng thái | Đã làm      |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung                                |
| ------- | ---------- | --------------------------------------- |
| v0.1    | 2027-01-01 | Bản đầu tiên                            |
| v1.0    | 2027-01-01 | Sửa theo code đã làm                    |
| v1.1    | 2027-01-02 | Mỗi app một cookie, theo header `X-App` |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                         |
| ------------------- | -------------------------------- |
| Màn hình dùng       | Mọi app                          |
| Module / bảng chính | `identity` / `tmp_refresh_token` |
| Loại                | Ghi                              |
| Idempotency         | Tự nhiên: gọi lại vẫn 204        |
| Chống ghi đè        | Không áp dụng                    |

### 3.2 Mô tả

Thu hồi phiên hiện tại và xóa cookie. Gọi lại nhiều lần vẫn thành công.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/auth/logout
```

### 4.2 Header

`X-App`: app đang gọi, `admin`, `seller` hoặc `buyer`. Quyết định tên cookie. Không gửi hoặc giá trị lạ thì dùng cookie `refresh_token`.

Mọi API dùng cookie refresh kiểm tra thêm header `Origin`: có gửi thì phải nằm trong `CORS_ORIGINS`, để trang khác không gửi hộ được. Trình duyệt luôn gửi header này với `POST`; công cụ dòng lệnh không gửi thì bỏ qua.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

Không áp dụng.

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`204`, không có nội dung.

### 6.2 Định nghĩa trường

Không áp dụng.

### 6.3 Mã lỗi

| Status | `code`      | Khi nào     | `field` / `message_key` | Frontend xử lý |
| ------ | ----------- | ----------- | ----------------------- | -------------- |
| 403    | `FORBIDDEN` | `Origin` lạ | -                       | -              |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                             | Áp dụng thế nào ở API này    |
| ---------------------------------------------- | ---------------------------- |
| [AUTH-08](../../business-rules/02-identity.md) | Thu hồi cả nhánh `family_id` |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                | Phạm vi dữ liệu                               |
| ---------------------- | --------------------------------------------- |
| Không cần access token | Phiên của cookie. Không có cookie vẫn trả 204 |

## 10. Xử lý

### 10.1 Các bước

Access token đã phát vẫn dùng được tới khi hết hạn, tối đa 15 phút. Đây là đánh đổi đã chọn để không phải hỏi database ở mỗi request.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng                | Thao tác            | Điều kiện                              |
| ------------------- | ------------------- | -------------------------------------- |
| `tmp_refresh_token` | UPDATE `revoked_at` | Cùng `family_id`, `revoked_at IS NULL` |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Có feature test trong `auth.spec.ts` của `shoplite-api`.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
