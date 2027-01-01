# CHAT-API-01: Danh sách hội thoại

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung    |
| ---------- | ----------- |
| API ID     | CHAT-API-01 |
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

Trả hội thoại của người gọi, có tin mới nhất đứng trước, kèm tổng số chưa đọc.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/conversations
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

| Tên       | Kiểu    | Bắt buộc | Mặc định | Quy tắc                                                                                      |
| --------- | ------- | -------- | -------- | -------------------------------------------------------------------------------------------- |
| `side`    | string  | Có       | -        | `BUYER` ở app người mua, `SELLER` ở app người bán                                            |
| `unread`  | boolean | Không    | `false`  | `true` thì chỉ trả hội thoại có tin chưa đọc                                                 |
| `keyword` | string  | Không    | -        | Tối đa 100; bỏ khoảng trắng hai đầu; không phân biệt hoa thường. Tên shop hoặc tên người mua |
| `cursor`  | string  | Không    | -        | Lấy từ `meta.next_cursor`                                                                    |
| `limit`   | integer | Không    | 20       | 1 tới 50                                                                                     |

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{
  "data": [
    {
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
  ],
  "meta": { "next_cursor": null, "unread_total": 1 }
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
| `meta.unread_total`           | Đếm                               | integer | Không    | Số **hội thoại** có tin chưa đọc, hiện trên biểu tượng          |

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                                  | `field` / `message_key`      | Frontend xử lý     |
| ------ | ------------------- | ---------------------------------------- | ---------------------------- | ------------------ |
| 422    | `VALIDATION_FAILED` | Query sai quy tắc 4.4 hoặc có tham số lạ | Tên tham số / `validation.*` | Hiện khung lỗi tải |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                               | Áp dụng thế nào ở API này                 |
| ------------------------------------------------ | ----------------------------------------- |
| [CHAT-03](../../business-rules/06-engagement.md) | `side=SELLER` lấy shop từ người đăng nhập |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò            | Phạm vi dữ liệu                                     |
| ------------------ | --------------------------------------------------- |
| Người đã đăng nhập | Chỉ hội thoại mình là người mua, hoặc của shop mình |

## 10. Xử lý

### 10.1 Các bước

Phân trang bằng cursor theo (`last_message_at`, `id`), vì thứ tự đổi liên tục khi có tin mới. Tin cuối được chép sẵn vào `t_conversation`, nên không phải tìm tin mới nhất của từng hội thoại.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng                   | Thao tác | Điều kiện                              |
| ---------------------- | -------- | -------------------------------------- |
| `t_conversation`       | SELECT   | `buyer_id` hoặc `shop_id`              |
| `mst_shop`, `mst_user` | SELECT   | Qua `public-api`, một lần cho cả trang |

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
