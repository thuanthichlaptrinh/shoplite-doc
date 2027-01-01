# 4. Sản phẩm

- **Màn hình:** AD-02, SE-03, SE-04, BU-01, BU-04
- **API:** [danh mục API](../../document-hub/specifications/api/README.md)

## 4.1 Admin thêm, sửa, xóa sản phẩm (M1)

| Tên                                                   | Ưu tiên | Điều kiện | Các bước | Kết quả mong đợi         | Nguồn  | Kết quả | Bug | Ghi chú           |
| ----------------------------------------------------- | ------- | --------- | -------- | ------------------------ | ------ | ------- | --- | ----------------- |
| **TC-PRD-001 · Thêm sản phẩm vào danh mục đã xóa**    | A       |           |          | 422, lỗi ở ô danh mục    | PRD-02 |         |     | Viết feature test |
| **TC-PRD-002 · Giá 0, âm, lẻ**                        | B       |           |          | Theo quyết định ở PRD-03 | PRD-03 |         |     | Viết feature test |
| **TC-PRD-004 · Nhập sai nhiều ô trong form sản phẩm** | B       |           |          | Mỗi ô hiện lỗi của nó    |        |         |     |                   |

## 4.2 Chuyển dữ liệu sang biến thể (M3)

| Tên                                                                     | Ưu tiên | Điều kiện | Các bước | Kết quả mong đợi          | Nguồn          | Kết quả | Bug | Ghi chú           |
| ----------------------------------------------------------------------- | ------- | --------- | -------- | ------------------------- | -------------- | ------- | --- | ----------------- |
| **TC-SHOP-003 · Chạy migration biến thể trên database có sẵn sản phẩm** | A       |           |          | Giá và tồn kho còn nguyên | PRD-11, PRD-12 |         |     | Viết feature test |

## 4.3 Người bán thêm sản phẩm, ảnh → đăng bán (M3)

| Tên                                                                 | Ưu tiên | Điều kiện | Các bước | Kết quả mong đợi | Nguồn  | Kết quả | Bug | Ghi chú           |
| ------------------------------------------------------------------- | ------- | --------- | -------- | ---------------- | ------ | ------- | --- | ----------------- |
| **TC-SHOP-005 · Tải lên file `.jpg` nhưng nội dung không phải ảnh** | B       |           |          | Bị từ chối       | PRD-16 |         |     | Viết feature test |

## 4.4 Người mua tìm, lọc, xem chi tiết (M3)

| Tên                                                                        | Ưu tiên | Điều kiện | Các bước | Kết quả mong đợi                | Nguồn           | Kết quả | Bug | Ghi chú           |
| -------------------------------------------------------------------------- | ------- | --------- | -------- | ------------------------------- | --------------- | ------- | --- | ----------------- |
| **TC-SHOP-006 · Lọc theo danh mục cha**                                    | B       |           |          | Có cả sản phẩm của danh mục con | PRD-18          |         |     | Viết feature test |
| **TC-SHOP-004 · Người mua mở sản phẩm nháp, bị ẩn, hoặc của shop bị khóa** | A       |           |          | 404, không có trong danh sách   | PRD-14, SHOP-05 |         |     | Viết feature test |
