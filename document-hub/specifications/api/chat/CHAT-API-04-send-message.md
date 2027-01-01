# CHAT-API-04: Gửi tin nhắn

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung    |
| ---------- | ----------- |
| API ID     | CHAT-API-04 |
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
| Idempotency         | `client_message_id`, xem 10.5                                                         |
| Chống ghi đè        | Không áp dụng                                                                         |

### 3.2 Mô tả

Lưu một tin nhắn rồi đẩy tới bên kia. Gửi qua HTTP, không gửi qua WebSocket, để có mã lỗi rõ ràng và gửi lại được.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/conversations/{id}/messages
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
{
  "client_message_id": "7d5c2b1e-3f6a-4c0e-9b57-0a4c1d2e3f40",
  "type": "TEXT",
  "text": "Áo này còn size M không shop?",
  "attachment_id": null
}
```

### 5.2 Định nghĩa trường

| Trường              | Cột DB              | Kiểu    | Bắt buộc | Cho null | Quy tắc                                                                |
| ------------------- | ------------------- | ------- | -------- | -------- | ---------------------------------------------------------------------- |
| `client_message_id` | `client_message_id` | string  | Có       | Không    | UUID, tạo một lần cho mỗi tin, giữ nguyên khi gửi lại                  |
| `type`              | `type`              | string  | Có       | Không    | Xem 5.3                                                                |
| `text`              | `text`              | string  | Có       | Có       | `TEXT`: 1 tới 1000 ký tự, không chỉ có khoảng trắng. Loại khác: `null` |
| `attachment_id`     | `attachment`        | integer | Có       | Có       | `TEXT`: `null`. Loại khác: `id` của ảnh đã tải, sản phẩm, hoặc đơn     |

### 5.3 Enum

| Trường | Giá trị   | Ý nghĩa                                                                           |
| ------ | --------- | --------------------------------------------------------------------------------- |
| `type` | `TEXT`    | Chữ                                                                               |
| `type` | `IMAGE`   | Ảnh đã tải qua [CHAT-API-06](CHAT-API-06-upload-image.md), do chính người gửi tải |
| `type` | `PRODUCT` | Sản phẩm của shop trong hội thoại                                                 |
| `type` | `ORDER`   | Đơn giữa đúng hai bên                                                             |

### 5.4 Upload file

Không áp dụng.

## 6. Response

### 6.1 Thành công

`201`

```json
{
  "data": {
    "id": 9001,
    "conversation_id": 77,
    "client_message_id": "7d5c2b1e-3f6a-4c0e-9b57-0a4c1d2e3f40",
    "sender": "BUYER",
    "type": "TEXT",
    "text": "Áo này còn size M không shop?",
    "attachment": null,
    "created_at": "2027-01-01T10:12:02.854Z"
  }
}
```

### 6.2 Định nghĩa trường

| Trường              | Cột DB               | Kiểu   | Cho null | Mô tả                                                                                                             |
| ------------------- | -------------------- | ------ | -------- | ----------------------------------------------------------------------------------------------------------------- |
| `sender`            | `sender`             | string | Không    | `BUYER`, `SELLER`                                                                                                 |
| `type`              | `type`               | string | Không    | Xem CHAT-API-04                                                                                                   |
| `text`              | `text`               | string | Có       | Chỉ có ở `TEXT`. Giao diện hiện như chữ thường, không nhận HTML                                                   |
| `attachment`        | `attachment` (JSONB) | object | Có       | `IMAGE`: `url`, `width`, `height`. `PRODUCT`: `id`, `name`, `image_url`, `price`. `ORDER`: `id`, `code`, `status` |
| `client_message_id` | Cùng tên             | string | Không    | Để giao diện ghép với tin đang chờ gửi                                                                            |

### 6.3 Mã lỗi

| Status | `code`                   | Khi nào                                               | `field` / `message_key`                           | Frontend xử lý               |
| ------ | ------------------------ | ----------------------------------------------------- | ------------------------------------------------- | ---------------------------- |
| 400    | `BAD_REQUEST`            | `id` không phải số nguyên từ 1 tới 2.147.483.647      | -                                                 | Thông báo lỗi chung          |
| 400    | `BAD_REQUEST`            | JSON hỏng                                             | -                                                 | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`              | Không tồn tại, hoặc ngoài phạm vi ở mục 9             | -                                                 | Thông báo, tải lại danh sách |
| 422    | `VALIDATION_FAILED`      | Sai quy tắc 5.2 hoặc có trường lạ                     | Tên trường / `validation.*`                       | Lỗi dưới ô                   |
| 409    | `CONVERSATION_CLOSED`    | Shop hoặc tài khoản bên kia bị khóa                   | -                                                 | Khóa ô nhập, giải thích      |
| 422    | `BUSINESS_RULE_CONFLICT` | Ảnh, sản phẩm hoặc đơn không hợp lệ với hội thoại này | `attachment_id` / `business.attachment_not_found` | Thông báo nổi                |
| 429    | `TOO_MANY_REQUESTS`      | Quá 20 tin mỗi phút                                   | Header `Retry-After`                              | Giữ nội dung, báo chờ        |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                                                                                             | Áp dụng thế nào ở API này |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| [CHAT-03 → CHAT-06](../../business-rules/06-engagement.md), [CHAT-08](../../business-rules/06-engagement.md), [CHAT-09](../../business-rules/06-engagement.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò            | Phạm vi dữ liệu                                     |
| ------------------ | --------------------------------------------------- |
| Người đã đăng nhập | Chỉ hội thoại mình là người mua, hoặc của shop mình |

## 10. Xử lý

### 10.1 Các bước

1. Kiểm tra quyền, trạng thái hai bên, giới hạn gửi.
2. Lấy dữ liệu của sản phẩm hoặc đơn ở server. Client chỉ gửi `id`, nên không giả được tên hay giá.
3. Khóa dòng hội thoại `FOR UPDATE`, thêm tin, cập nhật tin cuối và `*_read_id` của người gửi. Nhờ khóa, tin trong một hội thoại được commit đúng thứ tự `id`, và lấy theo `after_id` không bao giờ sót.
4. Commit xong mới đẩy `message.created` qua [CHAT-API-07](CHAT-API-07-realtime.md).

### 10.2 Transaction và khóa

Một transaction cho bước 3.

### 10.3 Bảng đọc và ghi

| Bảng             | Thao tác                    | Điều kiện                                                 |
| ---------------- | --------------------------- | --------------------------------------------------------- |
| `t_conversation` | SELECT … FOR UPDATE, UPDATE | `id`                                                      |
| `t_message`      | INSERT                      | Unique (`conversation_id`, `sender`, `client_message_id`) |

### 10.4 Việc làm sau commit

Đẩy tới phòng của cả hai bên, vì người gửi có thể mở nhiều tab. Đẩy lỗi thì bỏ qua: bên kia lấy lại bằng [CHAT-API-03](CHAT-API-03-list-messages.md).

### 10.5 Idempotency

Cùng `client_message_id`: trả tin đã lưu với 201, không so nội dung, không đẩy lại.

## 11. Lịch sử và log

Log `chat.message_sent` với `conversation_id`, `type`. **Không log nội dung tin.**

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Cần thử: gửi lại sau khi mất mạng; người thứ ba gửi vào hội thoại; gắn đơn của người khác.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                      | Giả định đang dùng                     |
| --- | -------------------------------------------- | -------------------------------------- |
| 1   | Có cho sửa, thu hồi tin đã gửi không?        | Không                                  |
| 2   | Có chặn hoặc báo cáo người quấy rối không?   | Chưa. Trước mắt chỉ có giới hạn số tin |
| 3   | Bên kia không mở app thì có gửi email không? | Không, chỉ hiện số chưa đọc            |
