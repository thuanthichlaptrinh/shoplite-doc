# AD-09-API-09: Cấp lại mật khẩu tạm

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-09-API-09 |
| Khu vực    | admin        |
| Trạng thái | Đã làm       |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung             |
| ------- | ---------- | -------------------- |
| v0.1    | 2027-01-01 | Bản đầu tiên         |
| v1.0    | 2027-01-01 | Sửa theo code đã làm |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                 |
| ------------------- | -------------------------------------------------------- |
| Màn hình dùng       | [AD-09](../../screen/admin/AD-09-user-list.md)           |
| Module / bảng chính | `identity` / `mst_user`, `mst_user_role`                 |
| Loại                | Ghi                                                      |
| Idempotency         | Không có. Gọi lại thì mật khẩu tạm trước đó mất hiệu lực |
| Chống ghi đè        | Không áp dụng                                            |

### 3.2 Mô tả

Sinh mật khẩu tạm mới cho **nhân viên** quên mật khẩu, và đăng xuất khỏi mọi thiết bị.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/admin/users/{id}/reset-password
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

`200`

```json
{ "data": { "temporary_password": "<16 ký tự ngẫu nhiên>" } }
```

### 6.2 Định nghĩa trường

| Trường                    | Cột DB          | Kiểu   | Cho null | Mô tả            |
| ------------------------- | --------------- | ------ | -------- | ---------------- |
| `data.temporary_password` | `password_hash` | string | Không    | Chỉ hiện một lần |

### 6.3 Mã lỗi

| Status | `code`                   | Khi nào                                                                 | `field` / `message_key`              | Frontend xử lý               |
| ------ | ------------------------ | ----------------------------------------------------------------------- | ------------------------------------ | ---------------------------- |
| 400    | `BAD_REQUEST`            | `id` không phải số nguyên từ 1 tới 2.147.483.647                        | -                                    | Thông báo lỗi chung          |
| 403    | `FORBIDDEN`              | Người bị thao tác có quyền mà người gọi không có, hoặc là `SUPER_ADMIN` | -                                    | Thông báo nổi                |
| 404    | `NOT_FOUND`              | Không tồn tại, hoặc ngoài phạm vi ở mục 9                               | -                                    | Thông báo, tải lại danh sách |
| 422    | `BUSINESS_RULE_CONFLICT` | Thao tác trên chính mình                                                | `id` / `business.cannot_change_self` | Thông báo nổi                |
| 422    | `BUSINESS_RULE_CONFLICT` | Người này không có role quản trị nào                                    | `id` / `business.not_staff`          | Thông báo nổi                |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                                                                                                                             | Áp dụng thế nào ở API này |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| [USER-02](../../business-rules/02-identity.md), [USER-04](../../business-rules/02-identity.md), [USER-08](../../business-rules/02-identity.md), [USER-09](../../business-rules/02-identity.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                          | Phạm vi dữ liệu |
| -------------------------------- | --------------- |
| Nhân viên có quyền `user.manage` | Toàn sàn        |

## 10. Xử lý

### 10.1 Các bước

Chỉ dùng cho nhân viên. Cho phép với người mua thì nhân viên có thể chiếm tài khoản khách hàng; người mua dùng luồng quên mật khẩu.

Phản hồi có `Cache-Control: no-store`.

### 10.2 Transaction và khóa

Một transaction.

### 10.3 Bảng đọc và ghi

| Bảng                | Thao tác                                              | Điều kiện             |
| ------------------- | ----------------------------------------------------- | --------------------- |
| `mst_user`          | UPDATE `password_hash`, `must_change_password = true` | `id`                  |
| `tmp_refresh_token` | UPDATE `revoked_at`                                   | Mọi phiên             |
| `t_audit_log`       | INSERT                                                | `user.password_reset` |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Ghi `t_audit_log` trong cùng transaction: ai làm, với ai, giá trị trước và sau. Không ghi mật khẩu.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-USER-004. Có feature test trong `staff.spec.ts` của `shoplite-api`.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
