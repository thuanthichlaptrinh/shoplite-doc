# BU-02: Đăng ký

## 1. Thông tin màn hình

| Hạng mục   | Nội dung    |
| ---------- | ----------- |
| Screen ID  | BU-02       |
| App        | buyer       |
| Đường dẫn  | `/register` |
| Người dùng | Khách       |
| Milestone  | M2          |
| Trạng thái | Đã làm      |

## 2. Mục đích

Khách tạo tài khoản bằng email và được đăng nhập luôn.

## 3. Điều kiện truy cập

Khách. Đã đăng nhập thì chuyển về [BU-01](BU-01-home.md). Chỉ nhận đường dẫn bắt đầu bằng một dấu `/` ở tham số `return_to`. Nhận địa chỉ bất kỳ sẽ bị lợi dụng để dẫn người dùng sang trang giả.

## 4. Di chuyển màn hình

| Từ                                  | Hành động                          | Tới                                                      |
| ----------------------------------- | ---------------------------------- | -------------------------------------------------------- |
| Thanh đầu trang                     | Bấm "Đăng ký"                      | BU-02                                                    |
| Thanh đầu trang, màn hẹp hơn 1024px | Bấm icon tài khoản, chọn "Đăng ký" | BU-02                                                    |
| BU-02                               | Đăng ký xong                       | Trang đang xem trước đó, mặc định [BU-01](BU-01-home.md) |
| BU-02                               | Bấm "Đăng nhập"                    | [BU-03](BU-03-login.md), giữ email đã nhập               |

## 5. Bố cục

![Đăng ký](../../../project-overview/images/BU-02.webp)

Một thẻ ở giữa, giữ thanh đầu trang rút gọn chỉ có logo và đổi ngôn ngữ.

## 6. Thành phần

### Form

| ID  | Tên      | Loại       | Input | Bắt buộc | Mặc định | Nguồn       | Mô tả                                                                    |
| --- | -------- | ---------- | ----- | -------- | -------- | ----------- | ------------------------------------------------------------------------ |
| I01 | Họ tên   | Ô nhập     | Có    | Có       | Rỗng     | `full_name` | Tối đa 100 ký tự                                                         |
| I02 | Email    | Ô nhập     | Có    | Có       | Rỗng     | `email`     | `autocomplete="email"`                                                   |
| I03 | Mật khẩu | Ô mật khẩu | Có    | Có       | Rỗng     | `password`  | 8 tới 72 ký tự, ghi rõ dưới ô. Có nút hiện, ẩn, nên không cần ô nhập lại |
| I04 | Đăng ký  | Nút        | -     | -        | -        | -           | Khóa khi đang gửi                                                        |

## 7. Validation

| ID  | Thành phần    | Điều kiện       | Message key                  |
| --- | ------------- | --------------- | ---------------------------- |
| V01 | I01, I02, I03 | Không để trống  | `validation.required`        |
| V02 | I02           | Đúng dạng email | `validation.email`           |
| V03 | I03           | Từ 8 ký tự      | `validation.password_length` |

## 8. Sự kiện

| ID  | Loại | Khi nào     | Xử lý                                                                                                                               |
| --- | ---- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| E01 | api  | Bấm Đăng ký | Kiểm tra mục 7, gọi [AUTH-API-01](../../api/auth/AUTH-API-01-register.md). Thành công: lưu token trong bộ nhớ, quay lại trang trước |

## 9. API sử dụng

| API ID                                                        | Dùng ở sự kiện | Trường gửi lên lấy từ đâu                          |
| ------------------------------------------------------------- | -------------- | -------------------------------------------------- |
| [AUTH-API-01](../../api/auth/AUTH-API-01-register.md) Đăng ký | E01            | I01 → `full_name`, I02 → `email`, I03 → `password` |

## 10. Thông báo

| Message key                  | Nội dung                | Hiện ở đâu |
| ---------------------------- | ----------------------- | ---------- |
| `validation.password_length` | Mật khẩu cần từ 8 ký tự | Dưới ô     |
| `validation.unique`          | Email đã được dùng      | Dưới ô     |

## 11. Trạng thái và lỗi

| Tình huống      | Giao diện                                |
| --------------- | ---------------------------------------- |
| 422 email trùng | Lỗi dưới ô email, kèm liên kết Đăng nhập |
| Mất mạng        | Thông báo nổi, giữ nguyên form           |

## 12. Liên quan

- Quy tắc: [AUTH-01 → AUTH-03](../../business-rules/02-identity.md)
- Test case: TC-AUTH-001
- Task: M2-UI-03

## 13. Chưa chốt

| #   | Câu hỏi  | Giả định đang dùng |
| --- | -------- | ------------------ |
| -   | Không có | -                  |
