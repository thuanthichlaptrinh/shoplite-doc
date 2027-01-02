# BU-03: Đăng nhập người mua

## 1. Thông tin màn hình

| Hạng mục   | Nội dung |
| ---------- | -------- |
| Screen ID  | BU-03    |
| App        | buyer    |
| Đường dẫn  | `/login` |
| Người dùng | Khách    |
| Milestone  | M2       |
| Trạng thái | Đã làm   |

## 2. Mục đích

Khách đăng nhập rồi quay lại đúng việc đang làm dở.

## 3. Điều kiện truy cập

Khách. Chỉ nhận đường dẫn bắt đầu bằng một dấu `/` ở tham số `return_to`. Nhận địa chỉ bất kỳ sẽ bị lợi dụng để dẫn người dùng sang trang giả.

## 4. Di chuyển màn hình

| Từ                                  | Hành động                            | Tới                                          |
| ----------------------------------- | ------------------------------------ | -------------------------------------------- |
| Thanh đầu trang                     | Bấm "Đăng nhập"                      | BU-03                                        |
| Thanh đầu trang, màn hẹp hơn 1024px | Bấm icon tài khoản, chọn "Đăng nhập" | BU-03                                        |
| BU-04                               | Thêm vào giỏ khi chưa đăng nhập      | BU-03, xong quay lại và tự thêm món đó       |
| BU-03                               | Đăng nhập xong                       | `return_to`, mặc định [BU-01](BU-01-home.md) |
| BU-03                               | Bấm "Đăng ký"                        | [BU-02](BU-02-register.md)                   |

## 5. Bố cục

![Đăng nhập người mua](../../../project-overview/images/BU-03.webp)

Như [BU-02](BU-02-register.md).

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

| ID  | Loại | Khi nào       | Xử lý                                                                                    |
| --- | ---- | ------------- | ---------------------------------------------------------------------------------------- |
| E01 | api  | Mở màn hình   | Gọi [AUTH-API-03](../../api/auth/AUTH-API-03-refresh.md). Còn phiên thì chuyển luôn      |
| E02 | api  | Bấm Đăng nhập | Kiểm tra mục 7, gọi [AUTH-API-02](../../api/auth/AUTH-API-02-login.md), rồi chuyển trang |

## 9. API sử dụng

| API ID                                                               | Dùng ở sự kiện | Trường gửi lên lấy từ đâu  |
| -------------------------------------------------------------------- | -------------- | -------------------------- |
| [AUTH-API-03](../../api/auth/AUTH-API-03-refresh.md) Khôi phục phiên | E01            | Cookie, trình duyệt tự gửi |
| [AUTH-API-02](../../api/auth/AUTH-API-02-login.md) Đăng nhập         | E02            | I01, I02                   |

## 10. Thông báo

| Message key                  | Nội dung                       | Hiện ở đâu |
| ---------------------------- | ------------------------------ | ---------- |
| `errors.INVALID_CREDENTIALS` | Email hoặc mật khẩu không đúng | Trên form  |

## 11. Trạng thái và lỗi

| Tình huống              | Giao diện                                                              |
| ----------------------- | ---------------------------------------------------------------------- |
| Đang khôi phục phiên    | Khung tải toàn trang, không nháy form đăng nhập                        |
| Sai email hoặc mật khẩu | Thông báo trên form, giữ email, xóa mật khẩu, không nói rõ sai cái nào |
| Mất mạng                | Thông báo nổi, giữ nguyên form                                         |

## 12. Liên quan

- Quy tắc: [AUTH-04 → AUTH-07](../../business-rules/02-identity.md)
- Test case: TC-AUTH-002, TC-AUTH-006
- Task: M2-UI-03

## 13. Chưa chốt

| #   | Câu hỏi  | Giả định đang dùng |
| --- | -------- | ------------------ |
| -   | Không có | -                  |
