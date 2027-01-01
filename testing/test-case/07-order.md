# 7. Xử lý đơn hàng

- **Màn hình:** BU-07, BU-08, SE-05, SE-06
- **API:** [danh mục API](../../document-hub/specifications/api/README.md)

## 7.1 Xác nhận → giao → nhận theo trạng thái (M4)

| Tên                                                          | Ưu tiên | Điều kiện | Các bước | Kết quả mong đợi | Nguồn  | Kết quả | Bug | Ghi chú           |
| ------------------------------------------------------------ | ------- | --------- | -------- | ---------------- | ------ | ------- | --- | ----------------- |
| **TC-ORD-009 · Thử mọi cặp trạng thái không có trong sơ đồ** | A       |           |          | 409              | ORD-10 |         |     | Viết feature test |

## 7.2 Hủy đơn → trả hàng về kho (M4)

| Tên                                                   | Ưu tiên | Điều kiện | Các bước | Kết quả mong đợi                | Nguồn          | Kết quả | Bug | Ghi chú           |
| ----------------------------------------------------- | ------- | --------- | -------- | ------------------------------- | -------------- | ------- | --- | ----------------- |
| **TC-ORD-007 · Hủy cùng một đơn 2 lần cùng lúc**      | A       |           |          | Kho chỉ tăng một lần            | ORD-11, ORD-14 |         |     | Viết feature test |
| **TC-ORD-008 · Người mua hủy đúng lúc shop xác nhận** | A       |           |          | Một bên thành công, một bên 409 | ORD-14         |         |     | Viết feature test |
