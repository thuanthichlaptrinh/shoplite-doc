# SE-02-API-02: Mở shop

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | SE-02-API-02 |
| Khu vực    | seller       |
| Trạng thái | Đã làm       |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung             |
| ------- | ---------- | -------------------- |
| v0.1    | 2027-01-01 | Bản đầu tiên         |
| v1.0    | 2027-01-02 | Sửa theo code đã làm |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                              |
| ------------------- | ----------------------------------------------------- |
| Màn hình dùng       | [SE-02](../../screen/seller/SE-02-shop.md)            |
| Module / bảng chính | `shop` / `mst_shop`                                   |
| Loại                | Ghi                                                   |
| Idempotency         | Không cần key. Gửi lại bị unique theo `owner_id` chặn |
| Chống ghi đè        | Không áp dụng                                         |

### 3.2 Mô tả

Mở shop và thêm vai trò `SELLER` cho người dùng, trong cùng một transaction. Dùng được ngay, không chờ duyệt.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/seller/shop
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
{ "name": "Tiệm Nhà Mây", "location": "Hà Nội", "description": "Đồ dùng hằng ngày." }
```

### 5.2 Định nghĩa trường

| Trường        | Cột DB        | Kiểu   | Bắt buộc | Cho null | Quy tắc                                                                   |
| ------------- | ------------- | ------ | -------- | -------- | ------------------------------------------------------------------------- |
| `name`        | `name`        | string | Có       | Không    | Tối đa 100; bỏ khoảng trắng hai đầu; duy nhất, không phân biệt hoa thường |
| `location`    | `location`    | string | Có       | Không    | Tối đa 100, không rỗng                                                    |
| `description` | `description` | string | Có       | Không    | Tối đa 500. Trống thì gửi chuỗi rỗng                                      |

### 5.3 Enum

Không áp dụng.

### 5.4 Upload file

Không áp dụng.

## 6. Response

### 6.1 Thành công

`201`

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

| Status | `code`                   | Khi nào                           | `field` / `message_key`               | Frontend xử lý        |
| ------ | ------------------------ | --------------------------------- | ------------------------------------- | --------------------- |
| 400    | `BAD_REQUEST`            | JSON hỏng                         | -                                     | Thông báo lỗi chung   |
| 422    | `VALIDATION_FAILED`      | Sai quy tắc 5.2 hoặc có trường lạ | Tên trường / `validation.*`           | Lỗi dưới ô            |
| 422    | `VALIDATION_FAILED`      | Tên shop đã có                    | `name` / `validation.unique`          | Lỗi dưới ô            |
| 422    | `BUSINESS_RULE_CONFLICT` | Đã có shop                        | `id` / `business.shop_already_opened` | Chuyển sang tổng quan |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                               | Áp dụng thế nào ở API này |
| ------------------------------------------------------------------------------------------------ | ------------------------- |
| [SHOP-01 → SHOP-03](../../business-rules/03-shop.md), [SHOP-07](../../business-rules/03-shop.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò            | Phạm vi dữ liệu    |
| ------------------ | ------------------ |
| Người đã đăng nhập | Mỗi người một shop |

## 10. Xử lý

### 10.1 Các bước

Module `shop` không ghi thẳng bảng `mst_user`. Nó gọi `public-api` của `identity` để thêm vai trò, và hai bên dùng chung transaction đang mở.

### 10.2 Transaction và khóa

Một transaction. `identity` khóa dòng người dùng trước, nên request thứ hai chờ rồi thấy shop đã có. Unique index trên `owner_id` là lớp chặn cuối.

### 10.3 Bảng đọc và ghi

| Bảng            | Thao tác | Điều kiện                                                            |
| --------------- | -------- | -------------------------------------------------------------------- |
| `mst_shop`      | INSERT   | `status = ACTIVE`                                                    |
| `mst_user_role` | INSERT   | Qua `identity`, chỉ thêm khi chưa có. Ghi cả `t_audit_log` (USER-09) |

### 10.4 Việc làm sau commit

Client gọi [AUTH-API-03](../auth/AUTH-API-03-refresh.md) để nhận token có `SELLER`. Chưa làm bước này thì các API `/seller` khác trả 403.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-SHOP-002, TC-SHOP-008.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                             | Giả định đang dùng                                      |
| --- | --------------------------------------------------- | ------------------------------------------------------- |
| 1   | Nơi gửi có phải chọn trong danh sách cố định không? | Server nhận chuỗi tự do; giao diện cho chọn 6 thành phố |
