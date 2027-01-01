# CHAT-API-02: Mở hội thoại

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung    |
| ---------- | ----------- |
| API ID     | CHAT-API-02 |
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
| Idempotency         | Tự nhiên: luôn trả cùng một hội thoại                                                 |
| Chống ghi đè        | Không áp dụng                                                                         |

### 3.2 Mô tả

Trả hội thoại giữa người mua và shop; chưa có thì tạo. Gọi khi bấm "Chat với shop" hoặc "Nhắn người mua". Chưa gửi tin nào thì hội thoại không hiện ở danh sách của bên kia.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/conversations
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
{ "shop_id": 3 }
```

### 5.2 Định nghĩa trường

| Trường     | Cột DB       | Kiểu    | Bắt buộc      | Cho null | Quy tắc                                                                          |
| ---------- | ------------ | ------- | ------------- | -------- | -------------------------------------------------------------------------------- |
| `shop_id`  | `shop_id`    | integer | Người mua gọi | Không    | Từ 1                                                                             |
| `order_id` | `t_order.id` | integer | Shop gọi      | Không    | Từ 1. Người mua lấy từ đơn, không nhận `buyer_id`. Gửi đúng một trong hai trường |

### 5.3 Enum

Không áp dụng.

### 5.4 Upload file

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{
  "data": {
    "id": 77,
    "shop": { "id": 3, "name": "Tiệm Nhà Mây" },
    "buyer": { "id": 7, "name": "Nguyễn Văn Mẫu" },
    "last_message": {
      "sender": "BUYER",
      "type": "TEXT",
      "preview": "Áo này còn size M không shop?"
    },
    "last_message_at": "2027-01-01T10:12:02.854Z",
    "unread_count": 1,
    "my_read_id": 9000,
    "their_read_id": 8998,
    "can_send": true
  }
}
```

### 6.2 Định nghĩa trường

| Trường                        | Cột DB                            | Kiểu    | Cho null | Mô tả                                                           |
| ----------------------------- | --------------------------------- | ------- | -------- | --------------------------------------------------------------- |
| `shop`, `buyer`               | `mst_shop`, `mst_user`            | object  | Không    | Chỉ `id`, `name`. Không lộ email, điện thoại                    |
| `last_message`                | Chép vào `t_conversation`         | object  | Có       | `null` khi chưa có tin. `preview` cắt ở 80 ký tự                |
| `unread_count`                | Tính                              | integer | Không    | Số tin của bên kia có `id` lớn hơn `my_read_id`, đếm tối đa 100 |
| `my_read_id`, `their_read_id` | `buyer_read_id`, `seller_read_id` | integer | Có       | Đã đọc tới tin nào. `their_read_id` dùng để hiện "Đã xem"       |
| `can_send`                    | Tính                              | boolean | Không    | `false` khi một bên bị khóa                                     |

### 6.3 Mã lỗi

| Status | `code`                   | Khi nào                                                                       | `field` / `message_key`         | Frontend xử lý      |
| ------ | ------------------------ | ----------------------------------------------------------------------------- | ------------------------------- | ------------------- |
| 400    | `BAD_REQUEST`            | JSON hỏng                                                                     | -                               | Thông báo lỗi chung |
| 422    | `VALIDATION_FAILED`      | Sai quy tắc 5.2 hoặc có trường lạ                                             | Tên trường / `validation.*`     | Lỗi dưới ô          |
| 404    | `NOT_FOUND`              | Shop không tồn tại hoặc bị khóa; đơn không tồn tại hoặc không thuộc shop mình | -                               | Thông báo nổi       |
| 422    | `BUSINESS_RULE_CONFLICT` | Shop của chính mình                                                           | `shop_id` / `business.own_shop` | Ẩn nút chat từ đầu  |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                                                                                   | Áp dụng thế nào ở API này |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| [CHAT-01](../../business-rules/06-engagement.md), [CHAT-02](../../business-rules/06-engagement.md), [CHAT-10](../../business-rules/06-engagement.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò            | Phạm vi dữ liệu                                     |
| ------------------ | --------------------------------------------------- |
| Người đã đăng nhập | Chỉ hội thoại mình là người mua, hoặc của shop mình |

## 10. Xử lý

### 10.1 Các bước

`INSERT … ON CONFLICT (buyer_id, shop_id) DO NOTHING`, rồi SELECT. Bấm hai lần hoặc hai bên cùng mở vẫn ra một hội thoại.

### 10.2 Transaction và khóa

Một transaction.

### 10.3 Bảng đọc và ghi

| Bảng                  | Thao tác       | Điều kiện                      |
| --------------------- | -------------- | ------------------------------ |
| `t_conversation`      | INSERT, SELECT | Unique (`buyer_id`, `shop_id`) |
| `mst_shop`, `t_order` | SELECT         | Qua `public-api`               |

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
