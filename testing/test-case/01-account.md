# 1. Tài khoản, đăng nhập

- **Màn hình:** AD-03, SE-01, BU-02, BU-03
- **API:** [danh mục API](../../document-hub/specifications/api/README.md)

## 1.1 Đăng ký → đăng nhập (M2)

| Tên                                                     | Ưu tiên | Điều kiện | Các bước | Kết quả mong đợi                             | Nguồn            | Kết quả | Bug | Ghi chú         |
| ------------------------------------------------------- | ------- | --------- | -------- | -------------------------------------------- | ---------------- | ------- | --- | --------------- |
| **TC-AUTH-001 · Đăng ký `A@x.com` khi đã có `a@x.com`** | A       |           |          | 422                                          | AUTH-02          |         |     | Có feature test |
| **TC-AUTH-002 · Sai mật khẩu, và email không tồn tại**  | A       |           |          | Hai phản hồi giống hệt nhau                  | AUTH-04          |         |     | Có feature test |
| **TC-AUTH-005 · Xem response và database**              | A       |           |          | Không có mật khẩu hay refresh token dạng gốc | AUTH-03, AUTH-06 |         |     | Có feature test |

## 1.2 Hết hạn phiên → làm mới → đăng xuất (M2)

| Tên                                                                 | Ưu tiên | Điều kiện | Các bước                                                                                                                                    | Kết quả mong đợi                                 | Nguồn   | Kết quả | Bug | Ghi chú         |
| ------------------------------------------------------------------- | ------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | ------- | ------- | --- | --------------- |
| **TC-AUTH-006 · Để access token hết hạn rồi thao tác tiếp**         | B       |           |                                                                                                                                             | Tự làm mới, không bị đẩy ra trang đăng nhập      | AUTH-05 |         |     |                 |
| **TC-AUTH-003 · Dùng lại refresh token cũ**                         | A       |           |                                                                                                                                             | 401, và token mới của phiên đó cũng bị thu hồi   | AUTH-07 |         |     | Có feature test |
| **TC-AUTH-007 · Mở admin và trang người mua trên cùng trình duyệt** | A       |           | 1. Đăng nhập admin<br>2. Đăng nhập trang người mua bằng tài khoản khác<br>3. Tải lại admin<br>4. Đăng xuất ở trang người mua, tải lại admin | Bước 3, 4: admin vẫn đăng nhập đúng tài khoản cũ | AUTH-06 |         |     | Có feature test |
| **TC-AUTH-008 · Đăng xuất khi đang mở hai tab**                     | B       |           | 1. Mở hai tab admin<br>2. Đăng xuất ở một tab                                                                                               | Bước 2: tab kia về trang đăng nhập ngay          | AUTH-08 |         |     | Có unit test    |
