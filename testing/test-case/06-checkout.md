# 6. Giỏ hàng, đặt hàng

- **Màn hình:** BU-05, BU-06
- **API:** [danh mục API](../../document-hub/specifications/api/README.md)

## 6.1 Thêm vào giỏ → đổi số lượng → bỏ món (M4)

Chưa viết case.

## 6.2 Đặt hàng → tách đơn theo shop → số tiền đúng (M4)

| Tên                                                   | Ưu tiên | Điều kiện | Các bước | Kết quả mong đợi                  | Nguồn  | Kết quả | Bug | Ghi chú           |
| ----------------------------------------------------- | ------- | --------- | -------- | --------------------------------- | ------ | ------- | --- | ----------------- |
| **TC-ORD-003 · Giỏ có 2 shop, đủ hàng**               | A       |           |          | 1 checkout, 2 đơn, tổng tiền đúng | ORD-02 |         |     | Viết feature test |
| **TC-ORD-004 · Người bán đổi giá ngay trước lúc đặt** | A       |           |          | 409 `PRICE_CHANGED`               | ORD-03 |         |     | Viết feature test |
| **TC-ORD-006 · Người bán đổi tên và giá sau khi bán** | B       |           |          | Đơn cũ giữ nguyên                 | ORD-08 |         |     | Viết feature test |

## 6.3 Hết hàng, nhiều người mua cùng lúc (M4)

| Tên                                                              | Ưu tiên | Điều kiện | Các bước | Kết quả mong đợi                           | Nguồn  | Kết quả | Bug | Ghi chú           |
| ---------------------------------------------------------------- | ------- | --------- | -------- | ------------------------------------------ | ------ | ------- | --- | ----------------- |
| **TC-ORD-001 · Tồn kho 1, 50 người đặt cùng lúc**                | A       |           |          | Đúng 1 đơn, tồn kho bằng 0                 | ORD-04 |         |     | Viết feature test |
| **TC-ORD-002 · Giỏ có 2 shop, một món hết hàng**                 | A       |           |          | 409, không đơn nào được tạo, kho không đổi | ORD-05 |         |     | Viết feature test |
| **TC-ORD-011 · Hai người đặt cùng 2 món theo thứ tự ngược nhau** | B       |           |          | Không treo, không lỗi 500                  | ORD-04 |         |     | Viết feature test |

## 6.4 Gửi lại yêu cầu đặt hàng (M4)

| Tên                                             | Ưu tiên | Điều kiện | Các bước | Kết quả mong đợi           | Nguồn  | Kết quả | Bug | Ghi chú           |
| ----------------------------------------------- | ------- | --------- | -------- | -------------------------- | ------ | ------- | --- | ----------------- |
| **TC-ORD-005 · Gửi lại cùng `Idempotency-Key`** | A       |           |          | Trả đơn cũ, không tạo thêm | ORD-09 |         |     | Viết feature test |
