# SE-07-API-01: Số liệu tổng quan của shop

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | SE-07-API-01 |
| Khu vực    | seller       |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                        |
| ------------------- | ----------------------------------------------- |
| Màn hình dùng       | [SE-07](../../screen/seller/SE-07-dashboard.md) |
| Module / bảng chính | `ordering` / `t_order`, và `catalog`            |
| Loại                | Đọc                                             |
| Idempotency         | Không áp dụng                                   |
| Chống ghi đè        | Không áp dụng                                   |

### 3.2 Mô tả

Trả mọi số liệu của màn tổng quan trong một lần gọi: việc cần làm, doanh số theo ngày, so với kỳ trước, hiệu quả từng sản phẩm, hàng sắp hết.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/seller/dashboard
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

| Tên    | Kiểu    | Bắt buộc | Mặc định | Quy tắc       |
| ------ | ------- | -------- | -------- | ------------- |
| `days` | integer | Không    | 7        | `7` hoặc `14` |

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{
  "data": {
    "order_counts": { "PENDING_CONFIRMATION": 6, "PROCESSING": 4, "…": 0 },
    "sold_out_products": 1,
    "draft_products": 2,
    "days": [
      { "date": "2026-12-26", "revenue": 4200000, "previous_revenue": 3100000, "orders": 3 }
    ],
    "current": { "revenue": 40381000, "orders": 18, "items": 51, "cancel_rate": 10 },
    "previous": { "revenue": 40381000, "orders": 18, "items": 51, "cancel_rate": 10 },
    "products": [
      {
        "id": 31,
        "name": "Áo thun cotton cổ tròn",
        "image_url": null,
        "quantity": 12,
        "previous_quantity": 8,
        "revenue": 1068000,
        "previous_revenue": 712000,
        "stock": 188
      }
    ],
    "low_stock": [
      {
        "product_id": 31,
        "product_name": "Áo thun cotton cổ tròn",
        "variant_name": "L",
        "image_url": null,
        "stock": 4
      }
    ]
  }
}
```

### 6.2 Định nghĩa trường

| Trường                          | Cột DB                                            | Kiểu   | Cho null | Mô tả                                                                                              |
| ------------------------------- | ------------------------------------------------- | ------ | -------- | -------------------------------------------------------------------------------------------------- |
| `data.order_counts`             | Như [SE-05-API-02](SE-05-API-02-order-summary.md) | object | Không    | Toàn thời gian                                                                                     |
| `data.days[]`                   | `t_order`                                         | array  | Không    | Đủ số ngày, cũ trước, ngày không có đơn trả 0. `previous_revenue` là ngày cùng vị trí của kỳ trước |
| `data.current`, `data.previous` | `t_order`                                         | object | Không    | `cancel_rate` là phần trăm đơn hủy trên mọi đơn đặt trong kỳ, `null` khi không có đơn              |
| `data.products[]`               | `t_order_item`                                    | array  | Không    | Doanh số cao trước, tối đa 50. `stock` là `null` khi sản phẩm đã xóa                               |
| `data.low_stock[]`              | `mst_product_variant`                             | array  | Không    | Tối đa 6 biến thể đang bán còn từ 5 trở xuống, ít nhất trước                                       |

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                                  | `field` / `message_key`      | Frontend xử lý     |
| ------ | ------------------- | ---------------------------------------- | ---------------------------- | ------------------ |
| 422    | `VALIDATION_FAILED` | Query sai quy tắc 4.4 hoặc có tham số lạ | Tên tham số / `validation.*` | Hiện khung lỗi tải |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

| Mã                                         | Áp dụng thế nào ở API này |
| ------------------------------------------ | ------------------------- |
| [SHOP-06](../../business-rules/03-shop.md) | Chỉ số liệu của shop mình |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò  | Phạm vi dữ liệu                                                              |
| -------- | ---------------------------------------------------------------------------- |
| `SELLER` | Chỉ dữ liệu của shop mình. Shop lấy từ người đăng nhập, không nhận `shop_id` |

## 10. Xử lý

### 10.1 Các bước

- Doanh số, số đơn, số món: tính theo **ngày đặt**, không gồm `CANCELLED` và `PENDING_PAYMENT`.
- Ngày tính theo giờ Việt Nam: `created_at AT TIME ZONE 'Asia/Ho_Chi_Minh'`. Kỳ này gồm cả hôm nay.
- Gộp ngay trong SQL, không tải đơn về rồi cộng bằng JavaScript. Chạy các câu song song.

### 10.2 Transaction và khóa

Không dùng. Các con số có thể lệch nhau vài giây, chấp nhận được.

### 10.3 Bảng đọc và ghi

| Bảng                                 | Thao tác                 | Điều kiện                   |
| ------------------------------------ | ------------------------ | --------------------------- |
| `t_order`                            | SELECT gộp theo ngày     | `shop_id`, hai kỳ liền nhau |
| `t_order_item`                       | SELECT gộp theo sản phẩm | Như trên                    |
| `mst_product`, `mst_product_variant` | SELECT                   | `shop_id`, qua `catalog`    |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Cần thử: đơn hủy không vào doanh số nhưng vào tỷ lệ hủy; shop mới không có đơn nào.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                               | Giả định đang dùng                           |
| --- | ----------------------------------------------------- | -------------------------------------------- |
| 1   | Khi dữ liệu lớn có cần bảng tổng hợp theo ngày không? | Chưa. Đo trước, thêm khi truy vấn quá 200 ms |
