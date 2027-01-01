# AD-09-API-02: Chi tiết người dùng

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-09-API-02 |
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
| Module / bảng chính | `identity` / `mst_user`, `mst_user_role`       |
| Loại                | Đọc                                            |
| Idempotency         | Không áp dụng                                  |
| Chống ghi đè        | Không áp dụng                                  |

### 3.2 Mô tả

Trả một người dùng, kèm số phiên đang mở và các lần bị tác động gần nhất. Shop có từ M3, số đơn từ M4.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/admin/users/{id}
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
{
  "data": {
    "id": 12,
    "email": "nhanvien@example.com",
    "full_name": "Nhân viên mẫu",
    "status": "ACTIVE",
    "roles": [{ "id": 4, "code": "ADMIN", "name": "Quản trị viên" }],
    "must_change_password": false,
    "last_login_at": "2027-01-01T08:00:00.000Z",
    "lock_version": 0,
    "created_at": "2027-01-01T03:00:00.000Z",
    "active_sessions": 2,
    "recent_changes": [
      {
        "action": "user.locked",
        "actor_name": "Quản trị mẫu",
        "reason": "Nghi lộ mật khẩu",
        "created_at": "2026-12-30T03:00:00.000Z"
      }
    ]
  }
}
```

### 6.2 Định nghĩa trường

| Trường                                   | Cột DB                      | Kiểu     | Cho null | Mô tả                                  |
| ---------------------------------------- | --------------------------- | -------- | -------- | -------------------------------------- |
| `id`, `email`, `full_name`, `created_at` | Cùng tên                    | -        | Không    |                                        |
| `status`                                 | `status`                    | string   | Không    | `ACTIVE`, `LOCKED`                     |
| `roles[]`                                | `mst_user_role`, `mst_role` | array    | Không    | Gồm cả `BUYER`, `SELLER`               |
| `must_change_password`                   | Cùng tên                    | boolean  | Không    | Đang dùng mật khẩu tạm                 |
| `last_login_at`                          | Cùng tên                    | datetime | Có       | `null` là chưa đăng nhập lần nào       |
| `lock_version`                           | Cùng tên                    | integer  | Không    | Gửi lại khi sửa, xóa                   |
| `shop`                                   | `mst_shop`                  | object   | Có       | **Từ M3**, qua `public-api` của `shop` |
| `order_count`                            | `t_order`                   | integer  | Không    | **Từ M4**, qua `ordering`              |
| `active_sessions`                        | `tmp_refresh_token`         | integer  | Không    | Số phiên còn hạn                       |
| `recent_changes[]`                       | `t_audit_log`               | array    | Không    | Tối đa 10 dòng, mới nhất trước         |

### 6.3 Mã lỗi

| Status | `code`        | Khi nào                                          | `field` / `message_key` | Frontend xử lý               |
| ------ | ------------- | ------------------------------------------------ | ----------------------- | ---------------------------- |
| 400    | `BAD_REQUEST` | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                       | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`   | Không tồn tại, hoặc ngoài phạm vi ở mục 9        | -                       | Thông báo, tải lại danh sách |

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

Không áp dụng.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng                                    | Thao tác               | Điều kiện                         |
| --------------------------------------- | ---------------------- | --------------------------------- |
| `mst_user`, `mst_user_role`, `mst_role` | SELECT                 | `id`, `deleted_at IS NULL`        |
| `tmp_refresh_token`                     | COUNT theo `family_id` | Còn hạn, chưa thu hồi             |
| `t_audit_log`                           | SELECT                 | `target_type = user`, `target_id` |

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
