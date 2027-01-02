# SE-01: Đăng nhập người bán

## 1. Thông tin màn hình

| Hạng mục   | Nội dung |
| ---------- | -------- |
| Screen ID  | SE-01    |
| App        | seller   |
| Đường dẫn  | `/login` |
| Người dùng | Khách    |
| Milestone  | M3       |
| Trạng thái | Đã làm   |

## 2. Mục đích

Người bán đăng nhập. Dùng chung tài khoản với app người mua; chưa có shop vẫn đăng nhập được để mở shop.

## 3. Điều kiện truy cập

Không cần đăng nhập. Chỉ nhận đường dẫn bắt đầu bằng một dấu `/` ở tham số `return_to`. Nhận địa chỉ bất kỳ sẽ bị lợi dụng để dẫn người dùng sang trang giả.

## 4. Di chuyển màn hình

| Từ                | Hành động                     | Tới                                                      |
| ----------------- | ----------------------------- | -------------------------------------------------------- |
| Mọi màn người bán | Chưa đăng nhập hoặc hết phiên | SE-01                                                    |
| SE-01             | Đăng nhập xong, đã có shop    | Trang đang định mở, mặc định [SE-07](SE-07-dashboard.md) |
| SE-01             | Đăng nhập xong, chưa có shop  | [SE-02](SE-02-shop.md)                                   |
| SE-01             | Bấm "Đăng ký"                 | [BU-02](../buyer/BU-02-register.md) ở app người mua      |

## 5. Bố cục

![Đăng nhập người bán](../../../project-overview/images/SE-01.webp)

## 6. Thành phần

### Form

| ID  | Tên        | Loại       | Input | Bắt buộc | Mặc định | Nguồn      | Mô tả                                                      |
| --- | ---------- | ---------- | ----- | -------- | -------- | ---------- | ---------------------------------------------------------- |
| I01 | Email      | Ô nhập     | Có    | Có       | Rỗng     | `email`    | `autocomplete="username"`                                  |
| I02 | Mật khẩu   | Ô mật khẩu | Có    | Có       | Rỗng     | `password` | Có nút hiện, ẩn. `autocomplete="current-password"`         |
| I03 | Đăng nhập  | Nút        | -     | -        | -        | -          | Khóa khi đang gửi                                          |
| I05 | Đăng ký    | Liên kết   | -     | -        | -        | -          | Sang BU-02 ở app người mua                                 |
| I04 | Giới thiệu | Chữ        | -     | -        | -        | -          | Ba lợi ích khi bán trên ShopLite, chỉ hiện ở màn hình rộng |

## 7. Validation

| ID  | Thành phần | Điều kiện                       | Message key                               |
| --- | ---------- | ------------------------------- | ----------------------------------------- |
| V01 | I01        | Không để trống, đúng dạng email | `validation.required`, `validation.email` |
| V02 | I02        | Không để trống                  | `validation.required`                     |

## 8. Sự kiện

| ID  | Loại | Khi nào       | Xử lý                                                                                                                                                            |
| --- | ---- | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| E01 | api  | Mở màn hình   | Gọi [AUTH-API-03](../../api/auth/AUTH-API-03-refresh.md). Còn phiên thì vào thẳng                                                                                |
| E02 | api  | Bấm Đăng nhập | Kiểm tra mục 7, gọi [AUTH-API-02](../../api/auth/AUTH-API-02-login.md), rồi [SE-02-API-01](../../api/seller/SE-02-API-01-get-my-shop.md) để biết đã có shop chưa |

## 9. API sử dụng

| API ID                                                                    | Dùng ở sự kiện | Trường gửi lên lấy từ đâu  |
| ------------------------------------------------------------------------- | -------------- | -------------------------- |
| [AUTH-API-03](../../api/auth/AUTH-API-03-refresh.md) Khôi phục phiên      | E01            | Cookie, trình duyệt tự gửi |
| [AUTH-API-02](../../api/auth/AUTH-API-02-login.md) Đăng nhập              | E02            | I01, I02                   |
| [SE-02-API-01](../../api/seller/SE-02-API-01-get-my-shop.md) Shop của tôi | E02            | Không gửi gì               |

## 10. Thông báo

| Message key                       | Nội dung                                               | Hiện ở đâu |
| --------------------------------- | ------------------------------------------------------ | ---------- |
| `errors.INVALID_CREDENTIALS`      | Email hoặc mật khẩu không đúng                         | Trên form  |
| `errors.PASSWORD_CHANGE_REQUIRED` | Hãy đăng nhập trang quản trị và đổi mật khẩu tạm trước | Trên form  |

## 11. Trạng thái và lỗi

| Tình huống              | Giao diện                                                              |
| ----------------------- | ---------------------------------------------------------------------- |
| Đang khôi phục phiên    | Khung tải toàn trang, không nháy form đăng nhập                        |
| Sai email hoặc mật khẩu | Thông báo trên form, giữ email, xóa mật khẩu, không nói rõ sai cái nào |
| Mất mạng                | Thông báo trên form, giữ email                                         |

## 12. Liên quan

- Quy tắc: [AUTH-04 → AUTH-06](../../business-rules/02-identity.md), [SHOP-01](../../business-rules/03-shop.md)
- Test case: TC-AUTH-002
- Task: M3-UI-01

## 13. Chưa chốt

| #   | Câu hỏi  | Giả định đang dùng |
| --- | -------- | ------------------ |
| -   | Không có | -                  |
