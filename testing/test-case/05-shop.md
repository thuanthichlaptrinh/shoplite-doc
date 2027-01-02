# 5. Shop

- **Màn hình:** SE-02, AD-04
- **API:** [danh mục API](../../document-hub/specifications/api/README.md)

## 5.1 Mở shop → sửa thông tin (M3)

| Tên                                                       | Ưu tiên | Điều kiện                       | Các bước                                                                                                                    | Kết quả mong đợi                                                                                       | Nguồn            | Kết quả | Bug | Ghi chú         |
| --------------------------------------------------------- | ------- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ---------------- | ------- | --- | --------------- |
| **TC-SHOP-002 · Mở shop thứ hai, gửi 2 request cùng lúc** | B       |                                 |                                                                                                                             | Chỉ có một shop                                                                                        | SHOP-02          |         |     | Có feature test |
| **TC-SHOP-008 · Mở shop trùng tên, khác hoa thường**      | B       | Đã có shop "Tiệm Nhà Mây"       | 1. Đăng nhập app người bán bằng tài khoản chưa có shop<br>2. Nhập Tên = TIỆM nhà mây → Mở shop<br>3. Đổi tên khác → Mở shop | Bước 2: Ô Tên shop báo “Giá trị đã được dùng”, tài khoản chưa thành người bán<br>Bước 3: Vào Tổng quan | SHOP-01, SHOP-03 |         |     | Có feature test |
| **TC-SHOP-009 · Sửa hồ sơ shop khi dữ liệu đã cũ**        | B       | Mở Hồ sơ shop ở hai trình duyệt | 1. Trình duyệt 1: sửa giới thiệu → Lưu<br>2. Trình duyệt 2: sửa giới thiệu → Lưu                                            | Bước 2: Báo dữ liệu đã bị thay đổi, form hiện bản mới                                                  | SHOP-06          |         |     | Có feature test |

## 5.2 Admin khóa → mở lại shop (M3)

| Tên                                    | Ưu tiên | Điều kiện          | Các bước                                                                                                                           | Kết quả mong đợi                                                                                                                            | Nguồn   | Kết quả | Bug | Ghi chú         |
| -------------------------------------- | ------- | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ------- | --- | --------------- |
| **TC-SHOP-007 · Khóa rồi mở lại shop** | A       | Có `shop.moderate` | 1. Quản trị → Shop → Khóa shop → xác nhận<br>2. Chủ shop tải lại app người bán<br>3. Chủ shop sửa hồ sơ<br>4. Quản trị mở lại shop | Bước 1: Trạng thái Bị khóa, số trên tab đổi<br>Bước 2: Có thông báo shop bị khóa<br>Bước 3: Lưu được, shop vẫn bị khóa<br>Bước 4: Hoạt động | SHOP-04 |         |     | Có feature test |
