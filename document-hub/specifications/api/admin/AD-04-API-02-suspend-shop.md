# AD-04-API-02: Khóa shop

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-04-API-02 |
| Khu vực    | admin        |
| Trạng thái | Đã làm       |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung             |
| ------- | ---------- | -------------------- |
| v0.1    | 2027-01-01 | Bản đầu tiên         |
| v1.0    | 2027-01-02 | Sửa theo code đã làm |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                        |
| ------------------- | ----------------------------------------------- |
| Màn hình dùng       | [AD-04](../../screen/admin/AD-04-shop-list.md)  |
| Module / bảng chính | `shop` / `mst_shop`                             |
| Loại                | Đổi trạng thái                                  |
| Idempotency         | Tự nhiên: đã khóa rồi thì trả 200, không đổi gì |
| Chống ghi đè        | Điều kiện trạng thái                            |

### 3.2 Mô tả

Khóa một shop. Sản phẩm biến mất khỏi trang người mua ngay, còn đơn đã có vẫn xử lý tiếp.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/admin/shops/{id}/suspend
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

`200`

```json
{
  "data": {
    "id": 3,
    "name": "Tiệm Nhà Mây",
    "location": "Hà Nội",
    "owner_email": "ten@example.com",
    "status": "SUSPENDED",
    "product_count": 11,
    "order_count": 36,
    "revenue": 40381000,
    "created_at": "2026-05-01T03:00:00.000Z"
  }
}
```

### 6.2 Định nghĩa trường

Như một phần tử của [AD-04-API-01](AD-04-API-01-list-shops.md).

### 6.3 Mã lỗi

| Status | `code`        | Khi nào                                          | `field` / `message_key` | Frontend xử lý               |
| ------ | ------------- | ------------------------------------------------ | ----------------------- | ---------------------------- |
| 400    | `BAD_REQUEST` | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                       | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`   | Không tồn tại, hoặc ngoài phạm vi ở mục 9        | -                       | Thông báo, tải lại danh sách |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                     | Áp dụng thế nào ở API này |
| -------------------------------------------------------------------------------------- | ------------------------- |
| [SHOP-04](../../business-rules/03-shop.md), [SHOP-05](../../business-rules/03-shop.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

| Trạng thái hiện tại | Hành động | Trạng thái mới |
| ------------------- | --------- | -------------- |
| `ACTIVE`            | Khóa      | `SUSPENDED`    |
| `SUSPENDED`         | Mở lại    | `ACTIVE`       |

## 9. Phân quyền

| Vai trò                            | Phạm vi dữ liệu |
| ---------------------------------- | --------------- |
| Nhân viên có quyền `shop.moderate` | Toàn sàn        |

## 10. Xử lý

### 10.1 Các bước

Không sửa từng sản phẩm. Mọi truy vấn phía người mua đã lọc theo `mst_shop.status`, nên mở lại shop thì sản phẩm về đúng trạng thái cũ.

### 10.2 Transaction và khóa

Một câu UPDATE. Người mua đang đặt đúng lúc khóa: [BU-06-API-01](../buyer/BU-06-API-01-place-order.md) đọc trạng thái shop bằng `FOR SHARE`, nên đơn hoặc được tạo trước khi khóa, hoặc bị từ chối.

### 10.3 Bảng đọc và ghi

| Bảng       | Thao tác        | Điều kiện               |
| ---------- | --------------- | ----------------------- |
| `mst_shop` | UPDATE `status` | `id`, `status = ACTIVE` |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Ghi `updated_by`, tăng `lock_version`. Nếu duyệt màn AD-10 thì ghi thêm nhật ký quản trị trong cùng transaction.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

TC-SHOP-004, TC-SHOP-007. Cần thử thêm: shop bị khóa vẫn xác nhận và giao được đơn cũ.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                            | Giả định đang dùng                    |
| --- | -------------------------------------------------- | ------------------------------------- |
| 1   | Có bắt admin nhập lý do để báo cho chủ shop không? | Chưa, giao diện hiện không có ô lý do |
