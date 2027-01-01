# CHAT-API-06: Tải ảnh chat

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung    |
| ---------- | ----------- |
| API ID     | CHAT-API-06 |
| Khu vực    | chat        |
| Trạng thái | Nháp        |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                                              |
| ------------------- | ------------------------------------------------------------------------------------- |
| Màn hình dùng       | [BU-18](../../screen/buyer/BU-18-chat.md), [SE-12](../../screen/seller/SE-12-chat.md) |
| Module / bảng chính | `chat` / `tmp_upload`                                                                 |
| Loại                | Ghi                                                                                   |
| Idempotency         | Không áp dụng                                                                         |
| Chống ghi đè        | Không áp dụng                                                                         |

### 3.2 Mô tả

Nhận một ảnh để gửi trong chat, trả `id` dùng làm `attachment_id`.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/conversations/uploads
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
{
  "data": { "id": 640, "url": "https://cdn.example.com/c/9f2c.webp", "width": 1200, "height": 900 }
}
```

### 6.2 Định nghĩa trường

| Trường                        | Cột DB          | Kiểu    | Cho null | Mô tả                       |
| ----------------------------- | --------------- | ------- | -------- | --------------------------- |
| `data.id`                     | `tmp_upload.id` | integer | Không    | Chỉ người tải lên dùng được |
| `data.url`, `width`, `height` | Cùng tên        | -       | Không    |                             |

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                             | `field` / `message_key`          | Frontend xử lý |
| ------ | ------------------- | ----------------------------------- | -------------------------------- | -------------- |
| 413    | `PAYLOAD_TOO_LARGE` | Lớn hơn 5 MB                        | -                                | Báo giới hạn   |
| 422    | `VALIDATION_FAILED` | Nội dung không phải JPEG, PNG, WebP | `file` / `validation.image_type` | Báo tên file   |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                               | Áp dụng thế nào ở API này |
| ------------------------------------------------ | ------------------------- |
| [CHAT-04](../../business-rules/06-engagement.md) | Một ảnh mỗi tin           |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò            | Phạm vi dữ liệu                                     |
| ------------------ | --------------------------------------------------- |
| Người đã đăng nhập | Chỉ hội thoại mình là người mua, hoặc của shop mình |

## 10. Xử lý

### 10.1 Các bước

Dùng chung phần xử lý ảnh với [SE-04-API-04](../seller/SE-04-API-04-upload-image.md), qua `public-api`.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng         | Thao tác | Điều kiện                   |
| ------------ | -------- | --------------------------- |
| `tmp_upload` | INSERT   | `user_id`, `used_at = NULL` |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Tác vụ hằng ngày xóa ảnh chưa gửi sau 24 giờ.

## 13. Ghi chú test

Chưa có test case riêng.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                                                | Giả định đang dùng                                                |
| --- | ---------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 1   | Ảnh chat có thể chứa thông tin riêng, trong khi URL ai có cũng mở được | Tên file ngẫu nhiên 128 bit. Chạy thật thì nên dùng URL ký có hạn |
