# AD-11-API-06: Danh sách quyền

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-11-API-06 |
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
| Màn hình dùng       | [AD-11](../../screen/admin/AD-11-role-list.md) |
| Module / bảng chính | `identity`, không có bảng                      |
| Loại                | Đọc                                            |
| Idempotency         | Không áp dụng                                  |
| Chống ghi đè        | Không áp dụng                                  |

### 3.2 Mô tả

Trả mọi quyền, gom theo nhóm, để vẽ bảng chọn quyền. Danh sách nằm trong code, cùng chỗ với guard.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/admin/permissions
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
{
  "data": [
    {
      "group": "shop",
      "permissions": [
        { "code": "shop.view", "requires": [] },
        { "code": "shop.moderate", "requires": ["shop.view"] }
      ]
    }
  ]
}
```

### 6.2 Định nghĩa trường

| Trường                          | Cột DB | Kiểu   | Cho null | Mô tả                                        |
| ------------------------------- | ------ | ------ | -------- | -------------------------------------------- |
| `data[].group`                  | -      | string | Không    | Giao diện dịch tên nhóm và tên quyền theo mã |
| `data[].permissions[].code`     | -      | string | Không    |                                              |
| `data[].permissions[].requires` | -      | array  | Không    | Quyền nên chọn kèm                           |

### 6.3 Mã lỗi

| Status                     | `code` | Khi nào | `field` / `message_key` | Frontend xử lý |
| -------------------------- | ------ | ------- | ----------------------- | -------------- |
| Chỉ có 401, 403, 500 chung | -      | -       | -                       | -              |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                             | Áp dụng thế nào ở API này                                                                |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------- |
| [ROLE-01](../../business-rules/02-identity.md) | Nguồn duy nhất. Một test kiểm tra mọi API `/admin` đều khai báo quyền có trong danh sách |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                        | Phạm vi dữ liệu |
| ------------------------------ | --------------- |
| Nhân viên có quyền `role.view` | Toàn sàn        |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng | Thao tác           | Điều kiện |
| ---- | ------------------ | --------- |
| -    | Không đọc database | -         |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-ROLE-005. Chưa có test tự động riêng.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
