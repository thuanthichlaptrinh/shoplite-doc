# BU-05-API-04: Bỏ một món

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | BU-05-API-04 |
| Khu vực    | buyer        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                  |
| ------------------- | ----------------------------------------- |
| Màn hình dùng       | [BU-05](../../screen/buyer/BU-05-cart.md) |
| Module / bảng chính | `ordering` / `t_cart_item`                |
| Loại                | Ghi, xóa hẳn                              |
| Idempotency         | Không áp dụng                             |
| Chống ghi đè        | Không áp dụng                             |

### 3.2 Mô tả

Xóa một dòng khỏi giỏ. Giỏ là dữ liệu tạm nên xóa hẳn, không xóa mềm.

## 4. Endpoint

### 4.1 Endpoint

```http
DELETE /api/v1/buyer/cart/items/{id}
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

| Tên  | Kiểu    | Mô tả          |
| ---- | ------- | -------------- |
| `id` | integer | Dòng trong giỏ |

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

| Vai trò | Phạm vi dữ liệu      |
| ------- | -------------------- |
| `BUYER` | Chỉ dữ liệu của mình |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Một câu DELETE.

### 10.3 Bảng đọc và ghi

| Bảng          | Thao tác | Điều kiện               |
| ------------- | -------- | ----------------------- |
| `t_cart_item` | DELETE   | `id`, giỏ của người gọi |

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
