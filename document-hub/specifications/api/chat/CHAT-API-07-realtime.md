# CHAT-API-07: Nhận tin ngay

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung    |
| ---------- | ----------- |
| API ID     | CHAT-API-07 |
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
| Module / bảng chính | `chat`                                                                                |
| Loại                | Kết nối giữ lâu                                                                       |
| Idempotency         | Không áp dụng                                                                         |
| Chống ghi đè        | Không áp dụng                                                                         |

### 3.2 Mô tả

Kênh Socket.IO đẩy tin mới, trạng thái đã đọc và đang gõ. Dùng chung kết nối với [NOTI-API-04](../notification/NOTI-API-04-realtime.md), khác namespace.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/ws/chat
```

### 4.2 Header

Access token gửi trong trường `auth` lúc bắt tay, không đặt trên URL.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

Không áp dụng.

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

| Sự kiện           | Chiều      | Nội dung                                                                         |
| ----------------- | ---------- | -------------------------------------------------------------------------------- |
| `message.created` | Server gửi | Như `data` của [CHAT-API-04](CHAT-API-04-send-message.md)                        |
| `message.read`    | Server gửi | `conversation_id`, `side`, `up_to_id`                                            |
| `typing`          | Hai chiều  | `conversation_id`. Client gửi tối đa 1 lần mỗi 3 giây; bên nhận tự ẩn sau 5 giây |

### 6.2 Định nghĩa trường

Xem bảng ở 6.1.

### 6.3 Mã lỗi

| Status | `code`            | Khi nào                            | `field` / `message_key` | Frontend xử lý            |
| ------ | ----------------- | ---------------------------------- | ----------------------- | ------------------------- |
| 401    | `UNAUTHENTICATED` | Token sai hoặc hết hạn lúc kết nối | `connect_error`         | Làm mới token rồi nối lại |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                                                                                   | Áp dụng thế nào ở API này |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| [CHAT-03](../../business-rules/06-engagement.md), [CHAT-06](../../business-rules/06-engagement.md), [CHAT-07](../../business-rules/06-engagement.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò            | Phạm vi dữ liệu                                     |
| ------------------ | --------------------------------------------------- |
| Người đã đăng nhập | Chỉ hội thoại mình là người mua, hoặc của shop mình |

## 10. Xử lý

### 10.1 Các bước

1. Xác thực lúc bắt tay, cho vào phòng `chat:user:<id>`, và `chat:shop:<id>` nếu có shop. Phòng do server chọn.
2. `typing` phải kiểm tra người gửi thuộc hội thoại trước khi chuyển tiếp, và không lưu.
3. Nối lại xong, client gọi [CHAT-API-03](CHAT-API-03-list-messages.md) với `after_id` là tin cuối đang có.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng | Thao tác           | Điều kiện |
| ---- | ------------------ | --------- |
| -    | Không ghi database | -         |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Nhiều tiến trình thì dùng Redis adapter, như [NOTI-API-04](../notification/NOTI-API-04-realtime.md).

## 13. Ghi chú test

Cần thử: tắt mạng 1 phút, bên kia gửi 3 tin, nối lại thấy đủ 3 tin, đúng thứ tự, không trùng.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
