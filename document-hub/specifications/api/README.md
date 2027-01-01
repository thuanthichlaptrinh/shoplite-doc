# Danh mục API

**Mở [api-list.csv](api-list.csv)** bằng Excel, Google Sheets, hoặc xem ngay trên GitHub. Mọi thay đổi về danh sách API sửa trong file đó.

## Các cột

| Cột       | Ý nghĩa                                                                                                                 |
| --------- | ----------------------------------------------------------------------------------------------------------------------- |
| Mã        | `<màn hình chính>-API-<số>`. Không thuộc riêng màn nào thì dùng `AUTH-API`, `NOTI-API`, `WH-API`, `SYS-API`, `CHAT-API` |
| Đường dẫn | Có tiền tố `/api/v1`                                                                                                    |
| Màn hình  | Mọi màn gọi API này, xem [danh sách màn hình](../../project-overview/03-screen-list.md)                                 |
| Quyền     | Vai trò được gọi. `Khách` là không cần đăng nhập. Dữ liệu của người khác luôn trả 404                                   |
| Quy tắc   | Mã trong `business-rules/` mà API phải tuân theo                                                                        |
| Milestone | Khi nào làm API                                                                                                         |
| Kế hoạch  | `Trong kế hoạch`, hoặc `Đề xuất` khi còn chờ quyết định                                                                 |
| Code      | Đã có trong [`shoplite-api`](https://github.com/thuanthichlaptrinh/shoplite-api) chưa                                   |
| Spec      | Đường dẫn file tính từ gốc repo. Trống là chưa viết                                                                     |

**Viết spec mới:** chép [mẫu](../../templates/api-spec.md) vào thư mục của khu vực, đặt tên `<mã>-<tên-ngắn>.md`, rồi ghi đường dẫn vào cột Spec.
