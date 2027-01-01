# NOTI-API-01: Thông báo của tôi

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | NOTI-API-01  |
| Khu vực    | notification |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                          |
| ------------------- | ------------------------------------------------- |
| Màn hình dùng       | [BU-11](../../screen/buyer/BU-11-notification.md) |
| Module / bảng chính | `t_notification`, module chưa chốt                |
| Loại                | Đọc                                               |
| Idempotency         | Không áp dụng                                     |
| Chống ghi đè        | Không áp dụng                                     |

### 3.2 Mô tả

Trả thông báo mới nhất trước, kèm số chưa đọc.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/notifications
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

| Tên        | Kiểu    | Bắt buộc | Mặc định | Quy tắc                                           |
| ---------- | ------- | -------- | -------- | ------------------------------------------------- |
| `audience` | string  | Có       | -        | `BUYER` ở app người mua, `SELLER` ở app người bán |
| `cursor`   | string  | Không    | -        | Lấy từ `meta.next_cursor`                         |
| `limit`    | integer | Không    | 20       | 1 tới 50                                          |

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{
  "data": [
    {
      "id": 300,
      "audience": "BUYER",
      "type": "ORDER_SHIPPED",
      "order_id": 1000,
      "params": { "code": "SL2701011000", "shop_name": "Tiệm Nhà Mây" },
      "read_at": null,
      "created_at": "2027-01-02T03:00:00.000Z"
    }
  ],
  "meta": { "next_cursor": "MzAw", "unread_count": 3 }
}
```

### 6.2 Định nghĩa trường

| Trường              | Cột DB           | Kiểu     | Cho null | Mô tả                                                                                                  |
| ------------------- | ---------------- | -------- | -------- | ------------------------------------------------------------------------------------------------------ |
| `audience`          | `audience`       | string   | Không    | `BUYER`, `SELLER`. Một người có thể vừa mua vừa bán                                                    |
| `type`              | `type`           | string   | Không    | `ORDER_PLACED`, `ORDER_PAID`, `ORDER_CONFIRMED`, `ORDER_SHIPPED`, `ORDER_DELIVERED`, `ORDER_CANCELLED` |
| `params`            | `params` (JSONB) | object   | Không    | Dữ liệu để ghép câu. **Server không gửi câu chữ**, giao diện dịch theo ngôn ngữ đang chọn              |
| `order_id`          | `order_id`       | integer  | Không    | Để mở đúng đơn                                                                                         |
| `read_at`           | `read_at`        | datetime | Có       | `null` là chưa đọc                                                                                     |
| `meta.next_cursor`  | -                | string   | Có       | `null` là hết                                                                                          |
| `meta.unread_count` | Đếm              | integer  | Không    | Đếm tối đa 100, giao diện hiện `99+`                                                                   |

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                                  | `field` / `message_key`      | Frontend xử lý     |
| ------ | ------------------- | ---------------------------------------- | ---------------------------- | ------------------ |
| 422    | `VALIDATION_FAILED` | Query sai quy tắc 4.4 hoặc có tham số lạ | Tên tham số / `validation.*` | Hiện khung lỗi tải |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                               | Áp dụng thế nào ở API này                                |
| ------------------------------------------------ | -------------------------------------------------------- |
| [NOTI-02](../../business-rules/06-engagement.md) | Thông báo lưu trong database, WebSocket chỉ để báo nhanh |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò            | Phạm vi dữ liệu        |
| ------------------ | ---------------------- |
| Người đã đăng nhập | Chỉ thông báo của mình |

## 10. Xử lý

### 10.1 Các bước

Phân trang bằng cursor theo `id`, khác quy ước `page` chung. Lý do: thông báo mới liên tục thêm vào đầu, phân trang theo số trang sẽ lặp lại dòng khi cuộn.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng             | Thao tác | Điều kiện                            |
| ---------------- | -------- | ------------------------------------ |
| `t_notification` | SELECT   | `user_id`, `audience`, `id < cursor` |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Tác vụ hằng ngày xóa thông báo quá 90 ngày.

## 13. Ghi chú test

Chưa có test case riêng.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
