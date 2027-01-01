# CHAT-API-03: Tin nhắn trong hội thoại

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung    |
| ---------- | ----------- |
| API ID     | CHAT-API-03 |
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
| Loại                | Đọc                                                                                   |
| Idempotency         | Không áp dụng                                                                         |
| Chống ghi đè        | Không áp dụng                                                                         |

### 3.2 Mô tả

Trả tin nhắn, mới nhất trước. Dùng cho cả hai việc: cuộn lên xem tin cũ, và lấy tin bị lỡ sau khi mất mạng.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/conversations/{id}/messages
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

| Tên  | Kiểu    | Mô tả     |
| ---- | ------- | --------- |
| `id` | integer | Hội thoại |

### 4.4 Query parameter

| Tên         | Kiểu    | Bắt buộc | Mặc định | Quy tắc                                                                               |
| ----------- | ------- | -------- | -------- | ------------------------------------------------------------------------------------- |
| `before_id` | integer | Không    | -        | Tin cũ hơn `id` này. Dùng khi cuộn lên                                                |
| `after_id`  | integer | Không    | -        | Tin mới hơn `id` này, **cũ nhất trước**. Dùng khi nối lại. Không gửi cùng `before_id` |
| `limit`     | integer | Không    | 30       | 1 tới 100                                                                             |

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{
  "data": [
    {
      "id": 9001,
      "conversation_id": 77,
      "client_message_id": "7d5c2b1e-3f6a-4c0e-9b57-0a4c1d2e3f40",
      "sender": "BUYER",
      "type": "TEXT",
      "text": "Áo này còn size M không shop?",
      "attachment": null,
      "created_at": "2027-01-01T10:12:02.854Z"
    }
  ],
  "meta": { "has_more": false }
}
```

### 6.2 Định nghĩa trường

| Trường              | Cột DB               | Kiểu    | Cho null | Mô tả                                                                                                             |
| ------------------- | -------------------- | ------- | -------- | ----------------------------------------------------------------------------------------------------------------- |
| `sender`            | `sender`             | string  | Không    | `BUYER`, `SELLER`                                                                                                 |
| `type`              | `type`               | string  | Không    | Xem [CHAT-API-04](CHAT-API-04-send-message.md)                                                                    |
| `text`              | `text`               | string  | Có       | Chỉ có ở `TEXT`. Giao diện hiện như chữ thường, không nhận HTML                                                   |
| `attachment`        | `attachment` (JSONB) | object  | Có       | `IMAGE`: `url`, `width`, `height`. `PRODUCT`: `id`, `name`, `image_url`, `price`. `ORDER`: `id`, `code`, `status` |
| `client_message_id` | Cùng tên             | string  | Không    | Để giao diện ghép với tin đang chờ gửi                                                                            |
| `meta.has_more`     | -                    | boolean | Không    | Còn tin theo hướng đang lấy                                                                                       |

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                                          | `field` / `message_key`      | Frontend xử lý               |
| ------ | ------------------- | ------------------------------------------------ | ---------------------------- | ---------------------------- |
| 400    | `BAD_REQUEST`       | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                            | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`         | Không tồn tại, hoặc ngoài phạm vi ở mục 9        | -                            | Thông báo, tải lại danh sách |
| 422    | `VALIDATION_FAILED` | Query sai quy tắc 4.4 hoặc có tham số lạ         | Tên tham số / `validation.*` | Hiện khung lỗi tải           |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                                 | Áp dụng thế nào ở API này        |
| -------------------------------------------------------------------------------------------------- | -------------------------------- |
| [CHAT-03](../../business-rules/06-engagement.md), [CHAT-06](../../business-rules/06-engagement.md) | Hội thoại của người khác trả 404 |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò            | Phạm vi dữ liệu                                     |
| ------------------ | --------------------------------------------------- |
| Người đã đăng nhập | Chỉ hội thoại mình là người mua, hoặc của shop mình |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng             | Thao tác | Điều kiện                    |
| ---------------- | -------- | ---------------------------- |
| `t_conversation` | SELECT   | `id`, là một trong hai bên   |
| `t_message`      | SELECT   | `conversation_id`, theo `id` |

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
