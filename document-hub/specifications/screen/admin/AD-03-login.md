# AD-03: Đăng nhập quản trị

## 1. Thông tin màn hình

| Hạng mục   | Nội dung |
| ---------- | -------- |
| Screen ID  | AD-03    |
| App        | admin    |
| Đường dẫn  | `/login` |
| Người dùng | Khách    |
| Milestone  | M2       |
| Trạng thái | Đã làm   |

## 2. Mục đích

Admin đăng nhập để vào trang quản trị.

## 3. Điều kiện truy cập

Không cần đăng nhập. Chỉ nhận đường dẫn bắt đầu bằng một dấu `/` ở tham số `return_to`. Nhận địa chỉ bất kỳ sẽ bị lợi dụng để dẫn người dùng sang trang giả.

## 4. Di chuyển màn hình

| Từ               | Hành động                     | Tới                                                                 |
| ---------------- | ----------------------------- | ------------------------------------------------------------------- |
| Mọi màn quản trị | Chưa đăng nhập hoặc hết phiên | AD-03                                                               |
| AD-03            | Đăng nhập xong                | Trang đang định mở, mặc định là màn đầu tiên người này có quyền xem |

## 5. Bố cục

![Đăng nhập quản trị](../../../project-overview/images/AD-03.webp)

Một thẻ ở giữa màn hình: logo, tiêu đề, form. Không có liên kết đăng ký. Khi chạy bằng dữ liệu mẫu, bên dưới có hai tài khoản mẫu: quản trị cấp cao và nhân viên hỗ trợ ít quyền hơn, để xem giao diện đổi theo quyền.

## 6. Thành phần

### Form

| ID  | Tên       | Loại       | Input | Bắt buộc | Mặc định | Nguồn      | Mô tả                                              |
| --- | --------- | ---------- | ----- | -------- | -------- | ---------- | -------------------------------------------------- |
| I01 | Email     | Ô nhập     | Có    | Có       | Rỗng     | `email`    | `autocomplete="username"`                          |
| I02 | Mật khẩu  | Ô mật khẩu | Có    | Có       | Rỗng     | `password` | Có nút hiện, ẩn. `autocomplete="current-password"` |
| I03 | Đăng nhập | Nút        | -     | -        | -        | -          | Khóa khi đang gửi                                  |

## 7. Validation

| ID  | Thành phần | Điều kiện                       | Message key                               |
| --- | ---------- | ------------------------------- | ----------------------------------------- |
| V01 | I01        | Không để trống, đúng dạng email | `validation.required`, `validation.email` |
| V02 | I02        | Không để trống                  | `validation.required`                     |

## 8. Sự kiện

| ID  | Loại | Khi nào                                          | Xử lý                                                                                                                                                |
| --- | ---- | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| E01 | api  | Mở màn hình                                      | Gọi [AUTH-API-03](../../api/auth/AUTH-API-03-refresh.md). Còn phiên và có ít nhất một quyền quản trị thì vào thẳng                                   |
| E02 | api  | Bấm Đăng nhập                                    | Kiểm tra mục 7, gọi [AUTH-API-02](../../api/auth/AUTH-API-02-login.md). Có ít nhất một quyền quản trị thì chuyển tới màn đầu tiên người này xem được |
| E03 | api  | Đăng nhập đúng nhưng không có quyền quản trị nào | Gọi [AUTH-API-04](../../api/auth/AUTH-API-04-logout.md), báo không có quyền, ở lại màn này                                                           |
| E04 | api  | `must_change_password` là `true`                 | Đổi form thành hai ô: mật khẩu mới, nhập lại. Gọi [AUTH-API-06](../../api/auth/AUTH-API-06-change-password.md), rồi mới vào trong                    |

## 9. API sử dụng

| API ID                                                                    | Dùng ở sự kiện | Trường gửi lên lấy từ đâu           |
| ------------------------------------------------------------------------- | -------------- | ----------------------------------- |
| [AUTH-API-03](../../api/auth/AUTH-API-03-refresh.md) Khôi phục phiên      | E01            | Cookie, trình duyệt tự gửi          |
| [AUTH-API-02](../../api/auth/AUTH-API-02-login.md) Đăng nhập              | E02            | I01, I02                            |
| [AUTH-API-04](../../api/auth/AUTH-API-04-logout.md) Đăng xuất             | E03            | Cookie                              |
| [AUTH-API-06](../../api/auth/AUTH-API-06-change-password.md) Đổi mật khẩu | E04            | Mật khẩu tạm vừa nhập, mật khẩu mới |

## 10. Thông báo

| Message key                  | Nội dung                              | Hiện ở đâu |
| ---------------------------- | ------------------------------------- | ---------- |
| `errors.INVALID_CREDENTIALS` | Email hoặc mật khẩu không đúng        | Trên form  |
| `auth.admin_only`            | Tài khoản này không có quyền quản trị | Trên form  |

## 11. Trạng thái và lỗi

| Tình huống              | Giao diện                                                              |
| ----------------------- | ---------------------------------------------------------------------- |
| Đang khôi phục phiên    | Khung tải toàn trang, không nháy form đăng nhập                        |
| Sai email hoặc mật khẩu | Thông báo trên form, giữ email, xóa mật khẩu, không nói rõ sai cái nào |
| 403 `ACCOUNT_LOCKED`    | "Tài khoản đã bị khóa. Hãy liên hệ quản trị viên"                      |
| Mất mạng                | Thông báo nổi, giữ nguyên form                                         |

## 12. Liên quan

- Quy tắc: [AUTH-04 → AUTH-06](../../business-rules/02-identity.md), [AUTH-09](../../business-rules/02-identity.md)
- Test case: TC-AUTH-002, TC-AUTH-004
- Task: M2-UI-02

## 13. Chưa chốt

| #   | Câu hỏi  | Giả định đang dùng |
| --- | -------- | ------------------ |
| -   | Không có | -                  |
