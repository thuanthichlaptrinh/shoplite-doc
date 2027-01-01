# NOTI-API-04: Nhận thông báo ngay

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | NOTI-API-04  |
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
| Loại                | Kết nối giữ lâu                                   |
| Idempotency         | Không áp dụng                                     |
| Chống ghi đè        | Không áp dụng                                     |

### 3.2 Mô tả

Kênh Socket.IO đẩy thông báo mới tới các tab đang mở. Chỉ báo nhanh: mất kết nối không mất thông báo, vì dữ liệu đã nằm trong database.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/ws/notifications
```

### 4.2 Header

Access token gửi trong trường `auth` lúc bắt tay của Socket.IO. **Không đặt trên URL**, vì URL bị ghi vào log.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

Không áp dụng.

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

Sự kiện server gửi, `notification.created`:

```json
{
  "id": 300,
  "audience": "BUYER",
  "type": "ORDER_SHIPPED",
  "order_id": 1000,
  "params": { "code": "SL2701011000", "shop_name": "Tiệm Nhà Mây" },
  "read_at": null,
  "created_at": "2027-01-02T03:00:00.000Z"
}
```

### 6.2 Định nghĩa trường

Như một phần tử của [NOTI-API-01](NOTI-API-01-list-notifications.md).

### 6.3 Mã lỗi

| Status | `code`            | Khi nào                            | `field` / `message_key` | Frontend xử lý            |
| ------ | ----------------- | ---------------------------------- | ----------------------- | ------------------------- |
| 401    | `UNAUTHENTICATED` | Token sai hoặc hết hạn lúc kết nối | `connect_error`         | Làm mới token rồi nối lại |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                                 | Áp dụng thế nào ở API này |
| -------------------------------------------------------------------------------------------------- | ------------------------- |
| [NOTI-01](../../business-rules/06-engagement.md), [NOTI-02](../../business-rules/06-engagement.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò            | Phạm vi dữ liệu        |
| ------------------ | ---------------------- |
| Người đã đăng nhập | Chỉ thông báo của mình |

## 10. Xử lý

### 10.1 Các bước

1. Xác thực lúc bắt tay, cho vào phòng `user:<id>:<audience>`. Client không tự chọn phòng được.
2. Token hết hạn khi đang nối: server ngắt, client làm mới rồi nối lại.
3. Nối lại xong, client gọi [NOTI-API-01](NOTI-API-01-list-notifications.md) để lấy phần bị lỡ.

**Tạo thông báo:** dòng `t_notification` được ghi trong cùng transaction đổi trạng thái đơn, nên không bao giờ thiếu. Việc đẩy qua Socket.IO chạy sau commit; đẩy lỗi thì bỏ qua.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng             | Thao tác | Điều kiện                                          |
| ---------------- | -------- | -------------------------------------------------- |
| `t_notification` | INSERT   | Trong transaction của `ordering`, qua `public-api` |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Chạy nhiều tiến trình thì dùng Redis adapter của Socket.IO để đẩy tới đúng tiến trình đang giữ kết nối.

## 13. Ghi chú test

Cần thử: mất mạng 1 phút rồi nối lại, thấy đủ thông báo; người khác không nhận được.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
