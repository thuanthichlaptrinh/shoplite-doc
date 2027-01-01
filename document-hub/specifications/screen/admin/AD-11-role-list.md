# AD-11: Role và quyền

## 1. Thông tin màn hình

| Hạng mục   | Nội dung                             |
| ---------- | ------------------------------------ |
| Screen ID  | AD-11                                |
| App        | admin                                |
| Đường dẫn  | `/roles`, `/roles/new`, `/roles/:id` |
| Người dùng | Nhân viên có `role.view`             |
| Milestone  | M2                                   |
| Trạng thái | Đã làm                               |

## 2. Mục đích

Admin tạo role và chọn role đó được làm gì.

## 3. Điều kiện truy cập

Cần đăng nhập và có quyền `role.view`. Chưa đăng nhập thì sang [AD-03](AD-03-login.md). Thiếu quyền thì hiện trang "Bạn không có quyền xem trang này", và menu không hiện mục này.

## 4. Di chuyển màn hình

| Từ        | Hành động            | Tới                                           |
| --------- | -------------------- | --------------------------------------------- |
| Menu trái | Chọn "Role và quyền" | AD-11                                         |
| I02       | Bấm số người dùng    | [AD-09](AD-09-user-list.md), đã lọc theo role |
| I01, I03  | Thêm, Sửa            | Trang form                                    |

## 5. Bố cục

![Role và quyền](../../../project-overview/images/AD-11.webp)

Danh sách là bảng như [AD-01](AD-01-category-list.md). Form mở thành trang riêng, vì bảng quyền cần nhiều chỗ: thông tin role ở trên, bên dưới là bảng quyền, mỗi nhóm một khối.

## 6. Thành phần

### Danh sách

| ID  | Tên       | Loại          | Input | Bắt buộc | Mặc định            | Nguồn         | Mô tả                                                      |
| --- | --------- | ------------- | ----- | -------- | ------------------- | ------------- | ---------------------------------------------------------- |
| I01 | Thêm role | Nút           | -     | -        | -                   | `role.manage` | Thiếu quyền thì ẩn                                         |
| I02 | Bảng      | Bảng          | -     | -        | Role hệ thống trước | `data[]`      | Tên và mã, mô tả, số quyền, số người dùng, nhãn "Hệ thống" |
| I03 | Sửa, Xóa  | Nút trên dòng | -     | -        | -                   | `is_system`   | Role hệ thống chỉ có nút Xem                               |

### Form

| ID  | Tên        | Loại                 | Input | Bắt buộc | Mặc định | Nguồn         | Mô tả                                                              |
| --- | ---------- | -------------------- | ----- | -------- | -------- | ------------- | ------------------------------------------------------------------ |
| I10 | Tên        | Ô nhập               | Có    | Có       | Rỗng     | `name`        | Tối đa 100                                                         |
| I11 | Mã         | Ô nhập               | Có    | Có       | Rỗng     | `code`        | Tự sinh từ tên khi thêm, ví dụ `CHAM_SOC_KHACH_HANG`. Khóa khi sửa |
| I12 | Mô tả      | Ô nhập               | Có    | Không    | Rỗng     | `description` | Tối đa 300                                                         |
| I13 | Bảng quyền | Ô đánh dấu theo nhóm | Có    | Từ 1     | Trống    | `permissions` | Có chọn cả nhóm. Quyền mình không có thì khóa, kèm giải thích      |
| I14 | Lưu        | Nút                  | -     | -        | -        | -             |                                                                    |

## 7. Validation

| ID  | Thành phần | Điều kiện                                          | Message key           |
| --- | ---------- | -------------------------------------------------- | --------------------- |
| V01 | I10, I11   | Không để trống                                     | `validation.required` |
| V02 | I11        | Chữ hoa không dấu, số, gạch dưới; bắt đầu bằng chữ | `validation.format`   |
| V03 | I13        | Chọn ít nhất một quyền                             | `validation.required` |

## 8. Sự kiện

| ID  | Loại   | Khi nào        | Xử lý                                                                                                                                                                                                                    |
| --- | ------ | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| E01 | api    | Mở danh sách   | Gọi [AD-11-API-01](../../api/admin/AD-11-API-01-list-roles.md)                                                                                                                                                           |
| E02 | api    | Mở form        | Gọi [AD-11-API-06](../../api/admin/AD-11-API-06-list-permissions.md); khi sửa gọi thêm [AD-11-API-02](../../api/admin/AD-11-API-02-get-role.md)                                                                          |
| E03 | screen | Chọn một quyền | Tự chọn các quyền trong `requires`. Bỏ quyền xem thì bỏ luôn các quyền cần nó                                                                                                                                            |
| E04 | api    | Lưu            | Kiểm tra mục 7, gọi [AD-11-API-03](../../api/admin/AD-11-API-03-create-role.md) hoặc [AD-11-API-04](../../api/admin/AD-11-API-04-update-role.md). Khi sửa role đang có người dùng thì hỏi lại, nêu số người bị ảnh hưởng |
| E05 | api    | Xác nhận xóa   | Gọi [AD-11-API-05](../../api/admin/AD-11-API-05-delete-role.md)                                                                                                                                                          |

## 9. API sử dụng

| API ID                                                                           | Dùng ở sự kiện | Trường gửi lên lấy từ đâu     |
| -------------------------------------------------------------------------------- | -------------- | ----------------------------- |
| [AD-11-API-01](../../api/admin/AD-11-API-01-list-roles.md) Danh sách             | E01            | Không gửi gì                  |
| [AD-11-API-06](../../api/admin/AD-11-API-06-list-permissions.md) Danh sách quyền | E02            | Không gửi gì                  |
| [AD-11-API-02](../../api/admin/AD-11-API-02-get-role.md) Chi tiết                | E02            | `id` trên URL                 |
| [AD-11-API-03](../../api/admin/AD-11-API-03-create-role.md) Tạo                  | E04            | I10 tới I13                   |
| [AD-11-API-04](../../api/admin/AD-11-API-04-update-role.md) Sửa                  | E04            | I10, I12, I13, `lock_version` |
| [AD-11-API-05](../../api/admin/AD-11-API-05-delete-role.md) Xóa                  | E05            | `id`, `lock_version`          |

## 10. Thông báo

| Message key                                  | Nội dung                                                         | Hiện ở đâu      |
| -------------------------------------------- | ---------------------------------------------------------------- | --------------- |
| `role.created`, `role.saved`, `role.deleted` | Đã tạo role; Đã lưu role; Đã xóa role                            | Thông báo nổi   |
| `business.role_in_use`                       | Còn {{count}} người đang giữ role này. Hãy đổi role cho họ trước | Thông báo nổi   |
| `business.system_role`                       | Không sửa được role hệ thống                                     | Thông báo nổi   |
| `business.permission_escalation`             | Không thể cho quyền mà bạn không có                              | Trên bảng quyền |

## 11. Trạng thái và lỗi

| Tình huống          | Giao diện                                          |
| ------------------- | -------------------------------------------------- |
| Đang tải            | Khung tải                                          |
| Tải lỗi             | Khung lỗi, có nút Thử lại                          |
| 409                 | Thông báo nổi, giữ nguyên lựa chọn, có nút tải lại |
| Rời đi khi chưa lưu | Hỏi xác nhận                                       |

## 12. Liên quan

- Quy tắc: [ROLE-01 → ROLE-06](../../business-rules/02-identity.md)
- Test case: TC-ROLE-001 → TC-ROLE-005
- Task: M2-UI-05

## 13. Chưa chốt

| #   | Câu hỏi  | Giả định đang dùng |
| --- | -------- | ------------------ |
| -   | Không có | -                  |
