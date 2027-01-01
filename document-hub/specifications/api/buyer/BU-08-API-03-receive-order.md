# BU-08-API-03: Đã nhận hàng

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | BU-08-API-03 |
| Khu vực    | buyer        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                                                           |
| ------------------- | -------------------------------------------------------------------------------------------------- |
| Màn hình dùng       | [BU-08](../../screen/buyer/BU-08-order-detail.md), [BU-07](../../screen/buyer/BU-07-order-list.md) |
| Module / bảng chính | `ordering` / `t_order`                                                                             |
| Loại                | Đổi trạng thái                                                                                     |
| Idempotency         | Không cần key. Gửi lại nhận 409                                                                    |
| Chống ghi đè        | Điều kiện trạng thái                                                                               |

### 3.2 Mô tả

Người mua xác nhận đã nhận hàng, đơn kết thúc.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/buyer/orders/{id}/receive
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

| Tên  | Kiểu    | Mô tả                |
| ---- | ------- | -------------------- |
| `id` | integer | Bản ghi cần thao tác |

### 4.4 Query parameter

Không áp dụng.

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`. Trả đơn như [BU-08-API-01](BU-08-API-01-get-order.md), với trạng thái mới.

### 6.2 Định nghĩa trường

Không áp dụng.

### 6.3 Mã lỗi

| Status | `code`                     | Khi nào                                          | `field` / `message_key` | Frontend xử lý               |
| ------ | -------------------------- | ------------------------------------------------ | ----------------------- | ---------------------------- |
| 400    | `BAD_REQUEST`              | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                       | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`                | Không tồn tại, hoặc ngoài phạm vi ở mục 9        | -                       | Thông báo, tải lại danh sách |
| 409    | `INVALID_STATE_TRANSITION` | Trạng thái hiện tại không cho phép, xem mục 8.1  | -                       | Thông báo, tải lại dữ liệu   |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                                                                          | Áp dụng thế nào ở API này |
| ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| [ORD-10](../../business-rules/04-ordering.md), [ORD-12](../../business-rules/04-ordering.md), [ORD-14](../../business-rules/04-ordering.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

| Trạng thái hiện tại | Hành động           | Trạng thái mới |
| ------------------- | ------------------- | -------------- |
| `SHIPPING`          | Người mua nhận hàng | `DELIVERED`    |

## 9. Phân quyền

| Vai trò | Phạm vi dữ liệu      |
| ------- | -------------------- |
| `BUYER` | Chỉ dữ liệu của mình |

## 10. Xử lý

### 10.1 Các bước

Chuyển trạng thái bằng **một câu có điều kiện**: `UPDATE t_order SET status = … WHERE id = ? AND status = <trạng thái cũ>`. Cập nhật 0 dòng nghĩa là bên kia vừa đổi trước, trả 409. Không đọc trạng thái rồi mới ghi.

### 10.2 Transaction và khóa

Một transaction: đổi trạng thái, ghi lịch sử, cộng `sold_count` của sản phẩm.

### 10.3 Bảng đọc và ghi

| Bảng                     | Thao tác                       | Điều kiện                             |
| ------------------------ | ------------------------------ | ------------------------------------- |
| `t_order`                | UPDATE                         | `id`, `buyer_id`, `status = SHIPPING` |
| `mst_product`            | UPDATE `sold_count + quantity` | Qua `catalog`                         |
| `t_order_status_history` | INSERT                         | `actor = BUYER`                       |

### 10.4 Việc làm sau commit

Báo cho shop (từ M6).

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Thêm một dòng `t_order_status_history` trong cùng transaction: từ, tới, ai đổi, lý do.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-ORD-009.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
