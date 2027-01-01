# AD-11-API-07: Role gán được

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-11-API-07 |
| Khu vực    | admin        |
| Trạng thái | Đã làm       |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v1.0    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                       |
| ------------------- | ---------------------------------------------- |
| Màn hình dùng       | [AD-09](../../screen/admin/AD-09-user-list.md) |
| Module / bảng chính | `identity` / `mst_role`, `mst_role_permission` |
| Loại                | Đọc                                            |
| Idempotency         | Không áp dụng                                  |
| Chống ghi đè        | Không áp dụng                                  |

### 3.2 Mô tả

Trả các role mà **người gọi** được phép gán cho người khác, cho ô chọn role ở AD-09. Tách khỏi [AD-11-API-01](AD-11-API-01-list-roles.md) vì cần quyền khác: người gán role không nhất thiết được xem mọi role.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/admin/roles/assignable
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

Không áp dụng.

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{ "data": [{ "id": 6, "code": "CUSTOMER_SUPPORT", "…": "như AD-11-API-02" }] }
```

### 6.2 Định nghĩa trường

Mỗi phần tử như [AD-11-API-02](AD-11-API-02-get-role.md).

### 6.3 Mã lỗi

| Status                     | `code` | Khi nào | `field` / `message_key` | Frontend xử lý |
| -------------------------- | ------ | ------- | ----------------------- | -------------- |
| Chỉ có 401, 403, 500 chung | -      | -       | -                       | -              |

## 7. Validation

Không có.

## 8. Quy tắc nghiệp vụ

| Mã                                             | Áp dụng thế nào ở API này                                                        |
| ---------------------------------------------- | -------------------------------------------------------------------------------- |
| [USER-07](../../business-rules/02-identity.md) | Bỏ `BUYER`, `SELLER`                                                             |
| [ROLE-05](../../business-rules/02-identity.md) | Bỏ role có quyền mà người gọi không có. `SUPER_ADMIN` chỉ hiện với `SUPER_ADMIN` |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                               | Phạm vi dữ liệu           |
| ------------------------------------- | ------------------------- |
| Nhân viên có quyền `user.assign_role` | Theo quyền của chính mình |

## 10. Xử lý

### 10.1 Các bước

Đọc mọi role rồi lọc ở `domain`, dùng chung một hàm với lúc gán ([AD-09-API-08](AD-09-API-08-assign-roles.md)), nên danh sách hiện ra và việc kiểm tra không bao giờ lệch nhau.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng                              | Thao tác | Điều kiện            |
| --------------------------------- | -------- | -------------------- |
| `mst_role`, `mst_role_permission` | SELECT   | `deleted_at IS NULL` |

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
