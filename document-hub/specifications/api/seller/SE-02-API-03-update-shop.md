# SE-02-API-03: Sửa hồ sơ shop

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | SE-02-API-03 |
| Khu vực    | seller       |
| Trạng thái | Đã làm       |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung             |
| ------- | ---------- | -------------------- |
| v0.1    | 2027-01-01 | Bản đầu tiên         |
| v1.0    | 2027-01-02 | Sửa theo code đã làm |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                   |
| ------------------- | ------------------------------------------ |
| Màn hình dùng       | [SE-02](../../screen/seller/SE-02-shop.md) |
| Module / bảng chính | `shop` / `mst_shop`                        |
| Loại                | Ghi                                        |
| Idempotency         | Không áp dụng                              |
| Chống ghi đè        | `lock_version`                             |

### 3.2 Mô tả

Sửa tên, nơi gửi, giới thiệu. Shop bị khóa vẫn sửa được hồ sơ, nhưng không tự mở khóa được.

## 4. Endpoint

### 4.1 Endpoint

```http
PUT /api/v1/seller/shop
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
{
  "name": "Tiệm Nhà Mây",
  "location": "Hà Nội",
  "description": "Gửi hàng trong 24 giờ.",
  "lock_version": 0
}
```

### 5.2 Định nghĩa trường

| Trường         | Cột DB         | Kiểu    | Bắt buộc | Cho null | Quy tắc                                                                   |
| -------------- | -------------- | ------- | -------- | -------- | ------------------------------------------------------------------------- |
| `name`         | `name`         | string  | Có       | Không    | Tối đa 100; bỏ khoảng trắng hai đầu; duy nhất, không phân biệt hoa thường |
| `location`     | `location`     | string  | Có       | Không    | Tối đa 100, không rỗng                                                    |
| `description`  | `description`  | string  | Có       | Không    | Tối đa 500. Trống thì gửi chuỗi rỗng                                      |
| `lock_version` | `lock_version` | integer | Có       | Không    | Đúng số đã đọc lúc mở form                                                |

### 5.3 Enum

Không áp dụng.

### 5.4 Upload file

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
    "lock_version": 1,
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

| Status | `code`                      | Khi nào                           | `field` / `message_key`            | Frontend xử lý             |
| ------ | --------------------------- | --------------------------------- | ---------------------------------- | -------------------------- |
| 400    | `BAD_REQUEST`               | JSON hỏng                         | -                                  | Thông báo lỗi chung        |
| 403    | `FORBIDDEN`                 | Token chưa có vai trò `SELLER`    | -                                  | Thông báo lỗi chung        |
| 404    | `NOT_FOUND`                 | Chưa mở shop                      | -                                  | Sang màn mở shop           |
| 409    | `DB_OPTIMISTIC_LOCK_FAILED` | `lock_version` đã cũ              | `lock_version` / `optimistic_lock` | Thông báo, tải lại dữ liệu |
| 422    | `VALIDATION_FAILED`         | Sai quy tắc 5.2 hoặc có trường lạ | Tên trường / `validation.*`        | Lỗi dưới ô                 |
| 422    | `VALIDATION_FAILED`         | Tên shop đã có                    | `name` / `validation.unique`       | Lỗi dưới ô                 |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                     | Áp dụng thế nào ở API này                   |
| -------------------------------------------------------------------------------------- | ------------------------------------------- |
| [SHOP-03](../../business-rules/03-shop.md), [SHOP-07](../../business-rules/03-shop.md) | Áp dụng đầy đủ                              |
| [SHOP-04](../../business-rules/03-shop.md)                                             | Gửi `status` thì bị từ chối vì là trường lạ |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò  | Phạm vi dữ liệu                                                              |
| -------- | ---------------------------------------------------------------------------- |
| `SELLER` | Chỉ dữ liệu của shop mình. Shop lấy từ người đăng nhập, không nhận `shop_id` |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Một câu UPDATE có điều kiện `lock_version`.

### 10.3 Bảng đọc và ghi

| Bảng       | Thao tác | Điều kiện                       |
| ---------- | -------- | ------------------------------- |
| `mst_shop` | UPDATE   | `owner_id`, `lock_version` khớp |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Ghi `updated_by`.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-SHOP-009.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                                                          | Giả định đang dùng                   |
| --- | -------------------------------------------------------------------------------- | ------------------------------------ |
| 1   | Đơn cũ có giữ tên shop lúc mua không? ORD-08 chỉ nói tên sản phẩm, biến thể, giá | Không, đơn cũ hiện tên shop hiện tại |
