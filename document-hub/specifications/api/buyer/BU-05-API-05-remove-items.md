# BU-05-API-05: Bỏ nhiều món

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | BU-05-API-05 |
| Khu vực    | buyer        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                        |
| ------------------- | --------------------------------------------------------------- |
| Màn hình dùng       | [BU-05](../../screen/buyer/BU-05-cart.md)                       |
| Module / bảng chính | `ordering` / `t_cart_item`                                      |
| Loại                | Ghi, xóa hẳn                                                    |
| Idempotency         | Tự nhiên. Dòng không có hoặc của người khác thì bỏ qua, vẫn 204 |
| Chống ghi đè        | Không áp dụng                                                   |

### 3.2 Mô tả

Xóa các dòng đã chọn bằng một request. Dùng `POST` vì nhiều proxy bỏ body của `DELETE`.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/buyer/cart/items/bulk-delete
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
{ "item_ids": [51, 52] }
```

### 5.2 Định nghĩa trường

| Trường     | Cột DB | Kiểu  | Bắt buộc | Cho null | Quy tắc                   |
| ---------- | ------ | ----- | -------- | -------- | ------------------------- |
| `item_ids` | `id`   | array | Có       | Không    | 1 tới 100 số, không trùng |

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

| Vai trò | Phạm vi dữ liệu      |
| ------- | -------------------- |
| `BUYER` | Chỉ dữ liệu của mình |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Một câu DELETE.

### 10.3 Bảng đọc và ghi

| Bảng          | Thao tác | Điều kiện                      |
| ------------- | -------- | ------------------------------ |
| `t_cart_item` | DELETE   | `id IN (…)`, giỏ của người gọi |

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
