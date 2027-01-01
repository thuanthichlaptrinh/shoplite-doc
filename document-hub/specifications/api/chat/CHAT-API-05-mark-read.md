# CHAT-API-05: Đánh dấu đã đọc

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung    |
| ---------- | ----------- |
| API ID     | CHAT-API-05 |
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
| Module / bảng chính | `chat` / `t_conversation`, `t_message`                                                |
| Loại                | Ghi                                                                                   |
| Idempotency         | Tự nhiên                                                                              |
| Chống ghi đè        | Không áp dụng                                                                         |

### 3.2 Mô tả

Ghi nhận người gọi đã đọc tới tin nào, và báo cho bên kia để hiện "Đã xem".

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/conversations/{id}/read
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

| Tên  | Kiểu    | Mô tả     |
| ---- | ------- | --------- |
| `id` | integer | Hội thoại |

### 4.4 Query parameter

Không áp dụng.

## 5. Request body

### 5.1 Ví dụ

```json
{ "up_to_id": 9001 }
```

### 5.2 Định nghĩa trường

| Trường     | Cột DB                                | Kiểu    | Bắt buộc | Cho null | Quy tắc                                                   |
| ---------- | ------------------------------------- | ------- | -------- | -------- | --------------------------------------------------------- |
| `up_to_id` | `buyer_read_id` hoặc `seller_read_id` | integer | Có       | Không    | Tin mới nhất đang hiện trên màn hình, thuộc hội thoại này |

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

| Status | `code`              | Khi nào                                          | `field` / `message_key`     | Frontend xử lý               |
| ------ | ------------------- | ------------------------------------------------ | --------------------------- | ---------------------------- |
| 400    | `BAD_REQUEST`       | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                           | Thông báo lỗi chung          |
| 400    | `BAD_REQUEST`       | JSON hỏng                                        | -                           | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`         | Không tồn tại, hoặc ngoài phạm vi ở mục 9        | -                           | Thông báo, tải lại danh sách |
| 422    | `VALIDATION_FAILED` | Sai quy tắc 5.2 hoặc có trường lạ                | Tên trường / `validation.*` | Lỗi dưới ô                   |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

| Mã                                               | Áp dụng thế nào ở API này |
| ------------------------------------------------ | ------------------------- |
| [CHAT-07](../../business-rules/06-engagement.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò            | Phạm vi dữ liệu                                     |
| ------------------ | --------------------------------------------------- |
| Người đã đăng nhập | Chỉ hội thoại mình là người mua, hoặc của shop mình |

## 10. Xử lý

### 10.1 Các bước

Chỉ cho tăng: `SET buyer_read_id = GREATEST(buyer_read_id, ?)`. Hai tab gửi lệch thứ tự không làm tin đã đọc thành chưa đọc.

Lưu một con số cho mỗi bên, không lưu trạng thái đã đọc trên từng tin.

### 10.2 Transaction và khóa

Một câu UPDATE.

### 10.3 Bảng đọc và ghi

| Bảng             | Thao tác | Điều kiện                  |
| ---------------- | -------- | -------------------------- |
| `t_conversation` | UPDATE   | `id`, là một trong hai bên |

### 10.4 Việc làm sau commit

Đẩy `message.read` qua [CHAT-API-07](CHAT-API-07-realtime.md).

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
