# AD-06-API-04: Hủy đợt flash sale

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-06-API-04 |
| Khu vực    | admin        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                              |
| ------------------- | ----------------------------------------------------- |
| Màn hình dùng       | [AD-06](../../screen/admin/AD-06-flash-sale.md)       |
| Module / bảng chính | `t_flash_sale`, `t_flash_sale_item`, module chưa chốt |
| Loại                | Đổi trạng thái                                        |
| Idempotency         | Tự nhiên: đã hủy thì trả 200                          |
| Chống ghi đè        | Điều kiện trạng thái                                  |

### 3.2 Mô tả

Hủy đợt sắp chạy hoặc đang chạy. Giá trở về bình thường ngay; đơn đã đặt giữ giá sale.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/admin/flash-sales/{id}/cancel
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

`200`. Trả đợt như [AD-06-API-02](AD-06-API-02-create-flash-sale.md), `status` là `CANCELLED`.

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

| Mã                                            | Áp dụng thế nào ở API này                          |
| --------------------------------------------- | -------------------------------------------------- |
| [ORD-08](../../business-rules/04-ordering.md) | Đơn cũ không đổi giá                               |
| [ORD-03](../../business-rules/04-ordering.md) | Người đang ở màn đặt hàng nhận 409 `PRICE_CHANGED` |

### 8.1 Chuyển trạng thái

| Trạng thái hiện tại   | Hành động | Trạng thái mới |
| --------------------- | --------- | -------------- |
| `UPCOMING`            | Tới giờ   | `RUNNING`      |
| `RUNNING`             | Hết giờ   | `ENDED`        |
| `UPCOMING`, `RUNNING` | Hủy       | `CANCELLED`    |

## 9. Phân quyền

| Vai trò                                | Phạm vi dữ liệu |
| -------------------------------------- | --------------- |
| Nhân viên có quyền `flash_sale.manage` | Toàn sàn        |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Một câu UPDATE.

### 10.3 Bảng đọc và ghi

| Bảng           | Thao tác              | Điều kiện               |
| -------------- | --------------------- | ----------------------- |
| `t_flash_sale` | UPDATE `cancelled_at` | `id`, `ends_at > now()` |

### 10.4 Việc làm sau commit

Xóa cache của [BU-12-API-01](../buyer/BU-12-API-01-current-flash-sale.md). Các tiến trình khác tự hết cache sau 2 giây.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Ghi `updated_by`.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Chưa có test case riêng.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
