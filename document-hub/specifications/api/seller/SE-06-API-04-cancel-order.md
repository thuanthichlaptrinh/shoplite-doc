# SE-06-API-04: Shop hủy đơn

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | SE-06-API-04 |
| Khu vực    | seller       |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                                                             |
| ------------------- | ---------------------------------------------------------------------------------------------------- |
| Màn hình dùng       | [SE-05](../../screen/seller/SE-05-order-list.md), [SE-06](../../screen/seller/SE-06-order-detail.md) |
| Module / bảng chính | `ordering` / `t_order`                                                                               |
| Loại                | Đổi trạng thái                                                                                       |
| Idempotency         | Không cần key. Gửi lại nhận 409, kho không cộng lần hai                                              |
| Chống ghi đè        | Điều kiện trạng thái                                                                                 |

### 3.2 Mô tả

Shop hủy đơn chưa xác nhận, trả hàng về kho trong cùng transaction.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/seller/orders/{id}/cancel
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

### 5.1 Ví dụ

```json
{ "reason": "Hết hàng" }
```

### 5.2 Định nghĩa trường

| Trường   | Cột DB          | Kiểu   | Bắt buộc | Cho null | Quy tắc                                                        |
| -------- | --------------- | ------ | -------- | -------- | -------------------------------------------------------------- |
| `reason` | `cancel_reason` | string | Có       | Không    | 1 tới 200 ký tự, không chỉ có khoảng trắng. Người mua đọc được |

### 5.3 Enum

Không áp dụng.

### 5.4 Upload file

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`. Trả đơn như [SE-06-API-01](SE-06-API-01-get-order.md), với trạng thái mới.

### 6.2 Định nghĩa trường

Không áp dụng.

### 6.3 Mã lỗi

| Status | `code`                     | Khi nào                                          | `field` / `message_key`     | Frontend xử lý               |
| ------ | -------------------------- | ------------------------------------------------ | --------------------------- | ---------------------------- |
| 400    | `BAD_REQUEST`              | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                           | Thông báo lỗi chung          |
| 400    | `BAD_REQUEST`              | JSON hỏng                                        | -                           | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`                | Không tồn tại, hoặc ngoài phạm vi ở mục 9        | -                           | Thông báo, tải lại danh sách |
| 409    | `INVALID_STATE_TRANSITION` | Trạng thái hiện tại không cho phép, xem mục 8.1  | -                           | Thông báo, tải lại dữ liệu   |
| 422    | `VALIDATION_FAILED`        | Sai quy tắc 5.2 hoặc có trường lạ                | Tên trường / `validation.*` | Lỗi dưới ô                   |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                                    | Áp dụng thế nào ở API này                         |
| ----------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| [ORD-10 → ORD-12](../../business-rules/04-ordering.md), [ORD-14](../../business-rules/04-ordering.md) | Áp dụng đầy đủ                                    |
| [PAY-09](../../business-rules/05-payment.md)                                                          | **Từ M5**, đơn đã trả tiền thì tạo khoản cần hoàn |
| [VOU-03](../../business-rules/06-engagement.md)                                                       | **Từ M6**, trả lại lượt voucher                   |

### 8.1 Chuyển trạng thái

| Trạng thái hiện tại    | Hành động               | Trạng thái mới |
| ---------------------- | ----------------------- | -------------- |
| `PENDING_CONFIRMATION` | Người mua hoặc shop hủy | `CANCELLED`    |

## 9. Phân quyền

| Vai trò  | Phạm vi dữ liệu                                                              |
| -------- | ---------------------------------------------------------------------------- |
| `SELLER` | Chỉ dữ liệu của shop mình. Shop lấy từ người đăng nhập, không nhận `shop_id` |

## 10. Xử lý

### 10.1 Các bước

Chuyển trạng thái bằng **một câu có điều kiện**: `UPDATE t_order SET status = … WHERE id = ? AND status = <trạng thái cũ>`. Cập nhật 0 dòng nghĩa là bên kia vừa đổi trước, trả 409. Không đọc trạng thái rồi mới ghi.

1. Đổi trạng thái có điều kiện như trên. **Chỉ request đổi được trạng thái mới đi tiếp**, nên kho không thể được cộng hai lần.
2. Cộng lại kho cho từng biến thể, theo `id` tăng dần.
3. Trả lượt voucher nếu có (từ M6).
4. Đơn đã trả tiền thì đánh dấu cần hoàn tiền (từ M5).
5. Ghi lịch sử.

### 10.2 Transaction và khóa

Một transaction cho cả 5 bước. Khóa các biến thể theo `id` tăng dần, cùng thứ tự với đặt hàng, để không khóa chéo.

### 10.3 Bảng đọc và ghi

| Bảng                     | Thao tác                  | Điều kiện                                                      |
| ------------------------ | ------------------------- | -------------------------------------------------------------- |
| `t_order`                | UPDATE                    | `id`, `shop_id`, `status = PENDING_CONFIRMATION`               |
| `mst_product_variant`    | UPDATE `stock + quantity` | Qua `public-api` của `catalog`, cả biến thể đã tắt hoặc đã xóa |
| `t_order_status_history` | INSERT                    | `actor = SELLER`                                               |

### 10.4 Việc làm sau commit

Gửi email (từ M5), báo cho người mua (từ M6).

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Thêm một dòng `t_order_status_history` trong cùng transaction: từ, tới, ai đổi, lý do.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-ORD-007, TC-ORD-008, TC-ORD-009.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
