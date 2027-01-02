# SE-02-API-01: Shop của tôi

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | SE-02-API-01 |
| Khu vực    | seller       |
| Trạng thái | Đã làm       |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung             |
| ------- | ---------- | -------------------- |
| v0.1    | 2027-01-01 | Bản đầu tiên         |
| v1.0    | 2027-01-02 | Sửa theo code đã làm |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                                                         |
| ------------------- | ------------------------------------------------------------------------------------------------ |
| Màn hình dùng       | [SE-01](../../screen/seller/SE-01-login.md), [SE-02](../../screen/seller/SE-02-shop.md), mọi màn |
| Module / bảng chính | `shop` / `mst_shop`                                                                              |
| Loại                | Đọc                                                                                              |
| Idempotency         | Không áp dụng                                                                                    |
| Chống ghi đè        | Không áp dụng                                                                                    |

### 3.2 Mô tả

Trả shop của người đang đăng nhập. Chưa mở shop thì `data` là `null`, không phải 404, vì đó là trạng thái bình thường và app dùng nó để chuyển sang màn mở shop.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/seller/shop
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
  "data": {
    "id": 3,
    "name": "Tiệm Nhà Mây",
    "description": "Đồ dùng hằng ngày.",
    "location": "Hà Nội",
    "status": "ACTIVE",
    "lock_version": 0,
    "created_at": "2027-01-01T10:12:02.854Z"
  }
}
```

### 6.2 Định nghĩa trường

| Trường                                                      | Cột DB         | Kiểu            | Cho null | Mô tả                             |
| ----------------------------------------------------------- | -------------- | --------------- | -------- | --------------------------------- |
| `data.id`, `data.name`, `data.description`, `data.location` | Cùng tên       | integer, string | Không    | `description` trống là chuỗi rỗng |
| `data.status`                                               | `status`       | string          | Không    | `ACTIVE`, `SUSPENDED`             |
| `data.lock_version`                                         | `lock_version` | integer         | Không    | Gửi lại khi sửa                   |
| `data.created_at`                                           | `created_at`   | datetime        | Không    |                                   |

### 6.3 Mã lỗi

| Status                     | `code` | Khi nào | `field` / `message_key` | Frontend xử lý |
| -------------------------- | ------ | ------- | ----------------------- | -------------- |
| Chỉ có 401, 403, 500 chung | -      | -       | -                       | -              |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                         | Áp dụng thế nào ở API này |
| ------------------------------------------ | ------------------------- |
| [SHOP-06](../../business-rules/03-shop.md) | Shop tìm theo `owner_id`  |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                                       | Phạm vi dữ liệu |
| --------------------------------------------- | --------------- |
| Người đã đăng nhập, chưa cần vai trò `SELLER` | Shop của mình   |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng       | Thao tác | Điều kiện  |
| ---------- | -------- | ---------- |
| `mst_shop` | SELECT   | `owner_id` |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Có feature test: tài khoản chưa có shop nhận `data: null`.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
