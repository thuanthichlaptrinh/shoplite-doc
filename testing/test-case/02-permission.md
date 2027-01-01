# 2. Phân quyền, tách dữ liệu

- **Màn hình:** Mọi màn cần đăng nhập
- **API:** [danh mục API](../../document-hub/specifications/api/README.md)

## 2.1 Chặn theo vai trò (M2)

| Tên                                                                                     | Ưu tiên | Điều kiện | Các bước | Kết quả mong đợi | Nguồn   | Kết quả | Bug | Ghi chú           |
| --------------------------------------------------------------------------------------- | ------- | --------- | -------- | ---------------- | ------- | ------- | --- | ----------------- |
| **TC-AUTH-004 · Gọi từng API `/admin` khi chưa đăng nhập, và bằng tài khoản người mua** | A       |           |          | 401, 403         | AUTH-09 |         |     | Viết feature test |

## 2.2 Shop này không đụng được dữ liệu shop kia (M3)

| Tên                                                                 | Ưu tiên | Điều kiện | Các bước | Kết quả mong đợi       | Nguồn           | Kết quả | Bug | Ghi chú           |
| ------------------------------------------------------------------- | ------- | --------- | -------- | ---------------------- | --------------- | ------- | --- | ----------------- |
| **TC-SHOP-001 · Người bán A xem, sửa, xóa sản phẩm của B bằng API** | A       |           |          | 404, dữ liệu không đổi | SHOP-06, PRD-10 |         |     | Viết feature test |

## 2.3 Người mua này không đụng được đơn người kia (M4)

| Tên                                                 | Ưu tiên | Điều kiện | Các bước | Kết quả mong đợi | Nguồn | Kết quả | Bug | Ghi chú           |
| --------------------------------------------------- | ------- | --------- | -------- | ---------------- | ----- | ------- | --- | ----------------- |
| **TC-ORD-010 · Người mua A xem hoặc hủy đơn của B** | A       |           |          | 404              |       |         |     | Viết feature test |
