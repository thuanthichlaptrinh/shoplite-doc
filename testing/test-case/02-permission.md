# 2. Phân quyền, tách dữ liệu

- **Màn hình:** Mọi màn cần đăng nhập
- **API:** [danh mục API](../../document-hub/specifications/api/README.md)

## 2.1 Chặn theo vai trò (M2)

| Tên                                                                                     | Ưu tiên | Điều kiện | Các bước | Kết quả mong đợi | Nguồn   | Kết quả | Bug | Ghi chú         |
| --------------------------------------------------------------------------------------- | ------- | --------- | -------- | ---------------- | ------- | ------- | --- | --------------- |
| **TC-AUTH-004 · Gọi từng API `/admin` khi chưa đăng nhập, và bằng tài khoản người mua** | A       |           |          | 401, 403         | AUTH-09 |         |     | Có feature test |

## 2.2 Shop này không đụng được dữ liệu shop kia (M3)

| Tên                                                                 | Ưu tiên | Điều kiện | Các bước | Kết quả mong đợi       | Nguồn           | Kết quả | Bug | Ghi chú           |
| ------------------------------------------------------------------- | ------- | --------- | -------- | ---------------------- | --------------- | ------- | --- | ----------------- |
| **TC-SHOP-001 · Người bán A xem, sửa, xóa sản phẩm của B bằng API** | A       |           |          | 404, dữ liệu không đổi | SHOP-06, PRD-10 |         |     | Viết feature test |

## 2.3 Người mua này không đụng được đơn người kia (M4)

| Tên                                                 | Ưu tiên | Điều kiện | Các bước | Kết quả mong đợi | Nguồn | Kết quả | Bug | Ghi chú           |
| --------------------------------------------------- | ------- | --------- | -------- | ---------------- | ----- | ------- | --- | ----------------- |
| **TC-ORD-010 · Người mua A xem hoặc hủy đơn của B** | A       |           |          | 404              |       |         |     | Viết feature test |

## 2.4 Tạo nhân viên, khóa, đổi role (M2)

| Tên                                                        | Ưu tiên | Điều kiện                                       | Các bước                                                                                                     | Kết quả mong đợi                                                                                                  | Nguồn   | Kết quả | Bug | Ghi chú         |
| ---------------------------------------------------------- | ------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- | ------- | ------- | --- | --------------- |
| **TC-USER-001 · Tạo nhân viên**                            | A       | Đăng nhập bằng `SUPER_ADMIN`                    | 1. Người dùng → Thêm nhân viên<br>2. Nhập email, họ tên, chọn role `ADMIN` → Lưu<br>3. Đóng, mở lại người đó | Bước 2: Hiện mật khẩu tạm<br>Bước 3: Không còn xem lại được mật khẩu                                              | USER-01 |         |     | Có feature test |
| **TC-USER-002 · Nhân viên đăng nhập lần đầu**              | A       | Có mật khẩu tạm                                 | 1. Đăng nhập bằng mật khẩu tạm<br>2. Mở thẳng `/categories`<br>3. Đổi mật khẩu                               | Bước 1: Hiện form đổi mật khẩu<br>Bước 2: Vẫn ở form đổi mật khẩu, API trả 403<br>Bước 3: Vào được trang quản trị | USER-02 |         |     | Có feature test |
| **TC-USER-003 · Khóa người đang đăng nhập**                | A       | Nhân viên B đang mở trang quản trị              | 1. A khóa B, nhập lý do<br>2. B bấm sang trang khác<br>3. B đăng nhập lại                                    | Bước 2: Bị đưa về màn đăng nhập<br>Bước 3: Báo tài khoản bị khóa                                                  | USER-03 |         |     | Có feature test |
| **TC-USER-004 · Tự khóa, tự đổi role của mình**            | A       | Đăng nhập bằng `SUPER_ADMIN`                    | 1. Gọi API khóa chính mình<br>2. Gọi API đổi role chính mình                                                 | Bước 1, 2: 422 `cannot_change_self`, dữ liệu không đổi                                                            | USER-04 |         |     | Có feature test |
| **TC-USER-005 · Hai `SUPER_ADMIN` khóa lẫn nhau cùng lúc** | A       | Chỉ có đúng hai `SUPER_ADMIN`                   | 1. Gửi hai request khóa cùng lúc                                                                             | Bước 1: Một thành công, một bị từ chối; còn đúng một người hoạt động                                              | USER-05 |         |     | Có feature test |
| **TC-USER-006 · Thu hồi quyền có hiệu lực ngay**           | A       | B giữ role có `shop.moderate`, đang mở màn Shop | 1. A gỡ role của B<br>2. B bấm Khóa shop, không tải lại trang                                                | Bước 2: 403, shop không đổi                                                                                       | ROLE-06 |         |     | Có feature test |

## 2.5 Tạo role, chọn quyền (M2)

| Tên                                                          | Ưu tiên | Điều kiện                                     | Các bước                                                                               | Kết quả mong đợi                                                             | Nguồn            | Kết quả | Bug | Ghi chú         |
| ------------------------------------------------------------ | ------- | --------------------------------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------- | ------- | --- | --------------- |
| **TC-ROLE-001 · Tạo role và dùng thử**                       | A       | Đăng nhập bằng `SUPER_ADMIN`                  | 1. Role và quyền → Thêm role<br>2. Chọn `shop.view` → Lưu<br>3. Gán cho B, B đăng nhập | Bước 2: Báo “Đã tạo role”<br>Bước 3: B chỉ thấy menu Shop, không có nút Khóa | ROLE-01          |         |     |                 |
| **TC-ROLE-002 · Cho quyền mà mình không có**                 | A       | B có `role.manage`, không có `payment.manage` | 1. B gọi API tạo role có `payment.manage`                                              | Bước 1: 422 `permission_escalation`, không tạo role                          | ROLE-05          |         |     | Có feature test |
| **TC-ROLE-003 · Xóa role còn người dùng, xóa role hệ thống** | A       | Role X có 1 người                             | 1. Xóa role X<br>2. Gọi API xóa `SUPER_ADMIN`                                          | Bước 1: Báo còn 1 người đang giữ<br>Bước 2: 422 `system_role`                | ROLE-02, ROLE-04 |         |     | Có feature test |
| **TC-ROLE-004 · Hai người cùng sửa một role**                | B       | X và Y cùng mở role A                         | 1. X bỏ một quyền → Lưu<br>2. Y thêm một quyền → Lưu                                   | Bước 1: Lưu được<br>Bước 2: 409, quyền vẫn như X đã lưu                      | AD-11-API-04     |         |     | Có feature test |
| **TC-ROLE-005 · Mọi API `/admin` đều khai báo quyền**        | A       |                                               | 1. Chạy test quét mọi route `/admin`                                                   | Bước 1: Route nào không khai báo quyền thì test báo lỗi                      | AUTH-09, ROLE-01 |         |     | Có feature test |
