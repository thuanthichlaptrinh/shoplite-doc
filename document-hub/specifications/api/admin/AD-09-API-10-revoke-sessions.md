# AD-09-API-10: Đăng xuất khỏi mọi thiết bị

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-09-API-10 |
| Khu vực    | admin        |
| Trạng thái | Đã làm       |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung             |
| ------- | ---------- | -------------------- |
| v0.1    | 2027-01-01 | Bản đầu tiên         |
| v1.0    | 2027-01-01 | Sửa theo code đã làm |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                       |
| ------------------- | ---------------------------------------------- |
| Màn hình dùng       | [AD-09](../../screen/admin/AD-09-user-list.md) |
| Module / bảng chính | `identity` / `tmp_refresh_token`               |
| Loại                | Ghi                                            |
| Idempotency         | Tự nhiên: không còn phiên nào vẫn trả 204      |
| Chống ghi đè        | Không áp dụng                                  |

### 3.2 Mô tả

Thu hồi mọi phiên của một người mà không khóa tài khoản, dùng khi họ báo mất máy.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/admin/users/{id}/revoke-sessions
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

| Tên  | Kiểu    | Mô tả                |
| ---- | ------- | -------------------- |
| `id` | integer | Bản ghi cần thao tác |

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

| Status | `code`        | Khi nào                                                                 | `field` / `message_key` | Frontend xử lý               |
| ------ | ------------- | ----------------------------------------------------------------------- | ----------------------- | ---------------------------- |
| 400    | `BAD_REQUEST` | `id` không phải số nguyên từ 1 tới 2.147.483.647                        | -                       | Thông báo lỗi chung          |
| 403    | `FORBIDDEN`   | Người bị thao tác có quyền mà người gọi không có, hoặc là `SUPER_ADMIN` | -                       | Thông báo nổi                |
| 404    | `NOT_FOUND`   | Không tồn tại, hoặc ngoài phạm vi ở mục 9                               | -                       | Thông báo, tải lại danh sách |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                             | Áp dụng thế nào ở API này |
| ---------------------------------------------------------------------------------------------- | ------------------------- |
| [USER-08](../../business-rules/02-identity.md), [USER-09](../../business-rules/02-identity.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                          | Phạm vi dữ liệu |
| -------------------------------- | --------------- |
| Nhân viên có quyền `user.manage` | Toàn sàn        |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Một transaction.

### 10.3 Bảng đọc và ghi

| Bảng                | Thao tác            | Điều kiện               |
| ------------------- | ------------------- | ----------------------- |
| `tmp_refresh_token` | UPDATE `revoked_at` | `user_id`, còn hiệu lực |
| `t_audit_log`       | INSERT              | `user.sessions_revoked` |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Ghi `t_audit_log` trong cùng transaction: ai làm, với ai, giá trị trước và sau. Không ghi mật khẩu.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Chưa có test tự động riêng.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
