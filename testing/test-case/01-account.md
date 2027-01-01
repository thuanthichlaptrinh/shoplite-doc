# 1. Tài khoản, đăng nhập

- **Màn hình:** AD-03, SE-01, BU-02, BU-03
- **API:** [danh mục API](../../document-hub/specifications/api/README.md)

## 1.1 Đăng ký → đăng nhập (M2)

| Tên                                                     | Ưu tiên | Điều kiện | Các bước | Kết quả mong đợi                             | Nguồn            | Kết quả | Bug | Ghi chú           |
| ------------------------------------------------------- | ------- | --------- | -------- | -------------------------------------------- | ---------------- | ------- | --- | ----------------- |
| **TC-AUTH-001 · Đăng ký `A@x.com` khi đã có `a@x.com`** | A       |           |          | 422                                          | AUTH-02          |         |     | Viết feature test |
| **TC-AUTH-002 · Sai mật khẩu, và email không tồn tại**  | A       |           |          | Hai phản hồi giống hệt nhau                  | AUTH-04          |         |     | Viết feature test |
| **TC-AUTH-005 · Xem response và database**              | A       |           |          | Không có mật khẩu hay refresh token dạng gốc | AUTH-03, AUTH-06 |         |     | Viết feature test |

## 1.2 Hết hạn phiên → làm mới → đăng xuất (M2)

| Tên                                                         | Ưu tiên | Điều kiện | Các bước | Kết quả mong đợi                               | Nguồn   | Kết quả | Bug | Ghi chú           |
| ----------------------------------------------------------- | ------- | --------- | -------- | ---------------------------------------------- | ------- | ------- | --- | ----------------- |
| **TC-AUTH-006 · Để access token hết hạn rồi thao tác tiếp** | B       |           |          | Tự làm mới, không bị đẩy ra trang đăng nhập    | AUTH-05 |         |     |                   |
| **TC-AUTH-003 · Dùng lại refresh token cũ**                 | A       |           |          | 401, và token mới của phiên đó cũng bị thu hồi | AUTH-07 |         |     | Viết feature test |
