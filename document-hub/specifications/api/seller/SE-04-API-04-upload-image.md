# SE-04-API-04: Tải ảnh lên

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | SE-04-API-04 |
| Khu vực    | seller       |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                           |
| ------------------- | -------------------------------------------------- |
| Màn hình dùng       | [SE-04](../../screen/seller/SE-04-product-form.md) |
| Module / bảng chính | `catalog` / `tmp_upload`                           |
| Loại                | Ghi                                                |
| Idempotency         | Không áp dụng                                      |
| Chống ghi đè        | Không áp dụng                                      |

### 3.2 Mô tả

Nhận một ảnh, kiểm tra nội dung, xử lý lại rồi lưu. Trả URL để gửi kèm sản phẩm.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/seller/uploads
```

### 4.2 Header

`Content-Type: multipart/form-data`.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

Không áp dụng.

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`201`

```json
{ "data": { "url": "https://cdn.example.com/p/tmp/9f2c.webp", "width": 1200, "height": 1200 } }
```

### 6.2 Định nghĩa trường

| Trường                      | Cột DB           | Kiểu    | Cho null | Mô tả                                              |
| --------------------------- | ---------------- | ------- | -------- | -------------------------------------------------- |
| `data.url`                  | `tmp_upload.url` | string  | Không    | Tên file ngẫu nhiên, không dùng tên người dùng gửi |
| `data.width`, `data.height` | -                | integer | Không    | Sau khi xử lý                                      |

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                                              | `field` / `message_key`          | Frontend xử lý           |
| ------ | ------------------- | ---------------------------------------------------- | -------------------------------- | ------------------------ |
| 413    | `PAYLOAD_TOO_LARGE` | Lớn hơn 5 MB                                         | -                                | Báo tên file và giới hạn |
| 422    | `VALIDATION_FAILED` | Thiếu file, hoặc nội dung không phải JPEG, PNG, WebP | `file` / `validation.image_type` | Báo tên file             |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                           | Áp dụng thế nào ở API này                                        |
| -------------------------------------------- | ---------------------------------------------------------------- |
| [PRD-16](../../business-rules/01-catalog.md) | Đọc các byte đầu của file, không tin phần đuôi và `Content-Type` |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò  | Phạm vi dữ liệu                                                              |
| -------- | ---------------------------------------------------------------------------- |
| `SELLER` | Chỉ dữ liệu của shop mình. Shop lấy từ người đăng nhập, không nhận `shop_id` |

## 10. Xử lý

### 10.1 Các bước

1. Ngắt ngay khi nhận quá 5 MB, không đọc hết rồi mới kiểm tra.
2. Nhận dạng loại theo nội dung.
3. Giải mã rồi lưu lại thành WebP, cạnh dài tối đa 1600 px. Việc này bỏ được vị trí chụp trong EXIF và mã độc giấu trong file. Từ chối ảnh trên 40 triệu điểm ảnh để không bị làm cạn bộ nhớ.
4. Lưu qua port `FileStorage`: ổ đĩa ở M3, S3 ở M7.

### 10.2 Transaction và khóa

Lưu file trước, ghi `tmp_upload` sau. Ghi lỗi thì file mồ côi được tác vụ dọn xóa.

### 10.3 Bảng đọc và ghi

| Bảng         | Thao tác | Điều kiện                   |
| ------------ | -------- | --------------------------- |
| `tmp_upload` | INSERT   | `shop_id`, `used_at = NULL` |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Tác vụ hằng ngày xóa ảnh chưa dùng sau 24 giờ.

## 13. Ghi chú test

TC-SHOP-005.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
