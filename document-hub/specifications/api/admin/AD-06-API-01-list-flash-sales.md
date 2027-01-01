# AD-06-API-01: Danh sách đợt flash sale

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-06-API-01 |
| Khu vực    | admin        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                              |
| ------------------- | ----------------------------------------------------- |
| Màn hình dùng       | [AD-06](../../screen/admin/AD-06-flash-sale.md)       |
| Module / bảng chính | `t_flash_sale`, `t_flash_sale_item`, module chưa chốt |
| Loại                | Đọc                                                   |
| Idempotency         | Không áp dụng                                         |
| Chống ghi đè        | Không áp dụng                                         |

### 3.2 Mô tả

Trả các đợt, bắt đầu muộn nhất trước, kèm sản phẩm và số đã bán.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/admin/flash-sales
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

| Tên        | Kiểu    | Bắt buộc | Mặc định | Quy tắc                                     |
| ---------- | ------- | -------- | -------- | ------------------------------------------- |
| `page`     | integer | Không    | 1        | Từ 1                                        |
| `per_page` | integer | Không    | 20       | 1 tới 100                                   |
| `status`   | string  | Không    | -        | `UPCOMING`, `RUNNING`, `ENDED`, `CANCELLED` |

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{
  "data": [{ "id": 8, "name": "Giờ vàng 20h", "status": "UPCOMING", "…": "như AD-06-API-02" }],
  "meta": { "total": 25, "page": 1, "per_page": 20, "total_pages": 2 }
}
```

### 6.2 Định nghĩa trường

Mỗi phần tử như `data` của [AD-06-API-02](AD-06-API-02-create-flash-sale.md).

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                                  | `field` / `message_key`      | Frontend xử lý     |
| ------ | ------------------- | ---------------------------------------- | ---------------------------- | ------------------ |
| 422    | `VALIDATION_FAILED` | Query sai quy tắc 4.4 hoặc có tham số lạ | Tên tham số / `validation.*` | Hiện khung lỗi tải |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                             | Áp dụng thế nào ở API này                |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------- |
| [FS-01](../../business-rules/07-flash-sale.md), [FS-04](../../business-rules/07-flash-sale.md) | `status` tính theo giờ server, không lưu |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                                | Phạm vi dữ liệu |
| -------------------------------------- | --------------- |
| Nhân viên có quyền `flash_sale.manage` | Toàn sàn        |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng                                | Thao tác      | Điều kiện |
| ----------------------------------- | ------------- | --------- |
| `t_flash_sale`, `t_flash_sale_item` | SELECT, COUNT | Bộ lọc    |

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
