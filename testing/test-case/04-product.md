# 4. Sản phẩm

- **Màn hình:** AD-02, SE-03, SE-04, BU-01, BU-04
- **API:** [danh mục API](../../document-hub/specifications/api/README.md)

## 4.1 Kiểm tra dữ liệu sản phẩm (M1, chạy lại khi có form người bán)

| Tên                                                   | Ưu tiên | Điều kiện                                                 | Các bước                                                                                                    | Kết quả mong đợi                                                                                                                                                       | Nguồn          | Kết quả | Bug | Ghi chú         |
| ----------------------------------------------------- | ------- | --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- | ------- | --- | --------------- |
| **TC-PRD-001 · Thêm sản phẩm vào danh mục đã xóa**    | A       | Danh mục X đã xóa                                         | 1. Gọi API thêm sản phẩm với `category_id` của X                                                            | Bước 1: 422 `category_not_found` ở `category_id`                                                                                                                       | PRD-02         |         |     | Có feature test |
| **TC-PRD-002 · Giá 0, âm, lẻ**                        | B       |                                                           | 1. Thêm sản phẩm với giá 0<br>2. Giá -1<br>3. Giá 10.5                                                      | Bước 1, 2, 3: 422 ở ô giá, không thêm dòng nào                                                                                                                         | PRD-03         |         |     | Có feature test |
| **TC-PRD-004 · Nhập sai nhiều ô trong form sản phẩm** | B       | Đã đăng nhập app người bán. Đã có sản phẩm slug `ao-thun` | 1. Mở form thêm, bấm Lưu ngay<br>2. Nhập slug `Áo thun`, giá 0<br>3. Nhập đủ các ô, slug `ao-thun`, bấm Lưu | Bước 1: tên, slug, danh mục, giá báo không được để trống<br>Bước 2: lỗi ở ô slug và ô giá<br>Bước 3: ô slug báo đã được dùng, hộp thoại vẫn mở, chữ đã nhập còn nguyên | PRD-01, PRD-03 |         |     |                 |

## 4.2 Chuyển dữ liệu sang biến thể (M3)

| Tên                                                                     | Ưu tiên | Điều kiện | Các bước | Kết quả mong đợi          | Nguồn          | Kết quả | Bug | Ghi chú         |
| ----------------------------------------------------------------------- | ------- | --------- | -------- | ------------------------- | -------------- | ------- | --- | --------------- |
| **TC-SHOP-003 · Chạy migration biến thể trên database có sẵn sản phẩm** | A       |           |          | Giá và tồn kho còn nguyên | PRD-11, PRD-12 |         |     | Có feature test |

## 4.3 Người bán thêm sản phẩm, ảnh → đăng bán (M3)

| Tên                                                                 | Ưu tiên | Điều kiện | Các bước | Kết quả mong đợi | Nguồn  | Kết quả | Bug | Ghi chú           |
| ------------------------------------------------------------------- | ------- | --------- | -------- | ---------------- | ------ | ------- | --- | ----------------- |
| **TC-SHOP-005 · Tải lên file `.jpg` nhưng nội dung không phải ảnh** | B       |           |          | Bị từ chối       | PRD-16 |         |     | Viết feature test |

## 4.4 Người mua tìm, lọc, xem chi tiết (M3)

| Tên                                                                        | Ưu tiên | Điều kiện                   | Các bước                 | Kết quả mong đợi                        | Nguồn           | Kết quả | Bug | Ghi chú                       |
| -------------------------------------------------------------------------- | ------- | --------------------------- | ------------------------ | --------------------------------------- | --------------- | ------- | --- | ----------------------------- |
| **TC-SHOP-006 · Lọc theo danh mục cha**                                    | B       | Sản phẩm nằm ở danh mục con | 1. Lọc theo danh mục cha | Bước 1: Có cả sản phẩm của danh mục con | PRD-18          |         |     | Có feature test               |
| **TC-SHOP-004 · Người mua mở sản phẩm nháp, bị ẩn, hoặc của shop bị khóa** | A       |                             |                          | 404, không có trong danh sách           | PRD-14, SHOP-05 |         |     | Có feature test cho danh sách |

## 4.5 Admin ẩn → hiện lại sản phẩm (M3)

| Tên                                       | Ưu tiên | Điều kiện                                     | Các bước                                                                                                                                              | Kết quả mong đợi                                                  | Nguồn  | Kết quả | Bug | Ghi chú         |
| ----------------------------------------- | ------- | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | ------ | ------- | --- | --------------- |
| **TC-PRD-005 · Ẩn rồi hiện lại sản phẩm** | A       | Có `product.moderate`, sản phẩm đang đăng bán | 1. Quản trị → Sản phẩm → Ẩn sản phẩm → xác nhận<br>2. Tìm sản phẩm đó ở trang người mua<br>3. Mở tab Bị ẩn → Hiện lại<br>4. Tìm lại ở trang người mua | Bước 1: Số trên tab đổi<br>Bước 2: Không thấy<br>Bước 4: Thấy lại | PRD-14 |         |     | Có feature test |
