# AD-09: Người dùng

## 1. Thông tin màn hình

| Hạng mục   | Nội dung                 |
| ---------- | ------------------------ |
| Screen ID  | AD-09                    |
| App        | admin                    |
| Đường dẫn  | `/users`, `/users/:id`   |
| Người dùng | Nhân viên có `user.view` |
| Milestone  | M2                       |
| Trạng thái | Đã làm                   |

## 2. Mục đích

Admin tìm người dùng, tạo nhân viên, gán role, khóa hoặc mở khóa tài khoản.

## 3. Điều kiện truy cập

Cần đăng nhập và có quyền `user.view`. Chưa đăng nhập thì sang [AD-03](AD-03-login.md). Thiếu quyền thì hiện trang "Bạn không có quyền xem trang này", và menu không hiện mục này.

## 4. Di chuyển màn hình

| Từ                          | Hành động                      | Tới                                                           |
| --------------------------- | ------------------------------ | ------------------------------------------------------------- |
| Menu trái                   | Chọn "Người dùng"              | AD-09                                                         |
| [AD-11](AD-11-role-list.md) | Bấm số người dùng của một role | AD-09, đã lọc theo role                                       |
| I05                         | Bấm một dòng                   | `/users/:id`                                                  |
| I12                         | Bấm shop                       | **Từ M3, M4.** [AD-04](AD-04-shop-list.md), tìm theo tên shop |

## 5. Bố cục

![Người dùng](../../../project-overview/images/AD-09.webp)

Danh sách như [AD-04](AD-04-shop-list.md): tab, ô tìm, bảng, nút thao tác trên dòng. Chi tiết mở thành trang riêng, chia hai cột: thông tin và role bên trái, hoạt động gần đây bên phải.

## 6. Thành phần

### Danh sách

| ID  | Tên                | Loại          | Input | Bắt buộc | Mặc định      | Nguồn         | Mô tả                                                                            |
| --- | ------------------ | ------------- | ----- | -------- | ------------- | ------------- | -------------------------------------------------------------------------------- |
| I01 | Thêm nhân viên     | Nút           | -     | -        | -             | `user.manage` | Thiếu quyền thì ẩn                                                               |
| I02 | Tab                | Tab           | Có    | -        | Tất cả        | `status`      | Tất cả, Hoạt động, Bị khóa                                                       |
| I03 | Tìm kiếm           | Ô tìm kiếm    | Có    | Không    | Rỗng          | `keyword`     | Họ tên hoặc email                                                                |
| I04 | Role               | Ô chọn        | Có    | Không    | Trống         | `role_id`     |                                                                                  |
| I05 | Bảng               | Bảng          | -     | -        | Mới tạo trước | `data[]`      | Họ tên và email, role, lần đăng nhập gần nhất, trạng thái kèm ngày tạo, thao tác |
| I06 | Khóa, Mở khóa, Xóa | Nút trên dòng | -     | -        | -             | `user.manage` | Ẩn ở dòng của chính mình                                                         |

### Trang chi tiết

| ID  | Tên              | Loại                   | Input | Bắt buộc | Mặc định | Nguồn                 | Mô tả                                                       |
| --- | ---------------- | ---------------------- | ----- | -------- | -------- | --------------------- | ----------------------------------------------------------- |
| I10 | Thông tin        | Chữ, nút Sửa           | -     | -        | -        | `data`                | Email, trạng thái, lần đăng nhập gần nhất, ngày tạo         |
| I11 | Role             | Các nhãn, nút Đổi role | -     | -        | -        | `roles[]`             | Nút cần `user.assign_role`                                  |
| I12 | Liên quan        | Chữ, liên kết          | -     | -        | -        | `shop`, `order_count` | **Từ M3, M4.** Không có shop thì ẩn                         |
| I13 | Bảo mật          | Hai nút                | -     | -        | -        | `active_sessions`     | Đăng xuất mọi thiết bị; Cấp lại mật khẩu, chỉ với nhân viên |
| I14 | Thay đổi gần đây | Dòng thời gian         | -     | -        | -        | `recent_changes[]`    | Ai, việc gì, lý do, lúc nào                                 |

### Hộp thoại thêm, sửa, đổi role, khóa

| ID  | Tên          | Loại                    | Input | Bắt buộc    | Mặc định | Nguồn                | Mô tả                                                        |
| --- | ------------ | ----------------------- | ----- | ----------- | -------- | -------------------- | ------------------------------------------------------------ |
| I20 | Email        | Ô nhập                  | Có    | Có          | Rỗng     | `email`              | Tối đa 254                                                   |
| I21 | Họ tên       | Ô nhập                  | Có    | Có          | Rỗng     | `full_name`          | Tối đa 100                                                   |
| I22 | Role         | Ô chọn nhiều            | Có    | Có khi thêm | Trống    | `role_ids`           | Chỉ hiện role mình gán được                                  |
| I23 | Lý do khóa   | Ô nhiều dòng            | Có    | Có          | Rỗng     | `reason`             | Tối đa 200                                                   |
| I24 | Mật khẩu tạm | Khung chữ, nút Sao chép | -     | -           | -        | `temporary_password` | Hiện sau khi tạo hoặc cấp lại, kèm cảnh báo chỉ hiện một lần |

## 7. Validation

| ID  | Thành phần         | Điều kiện       | Message key           |
| --- | ------------------ | --------------- | --------------------- |
| V01 | I20, I21, I22, I23 | Không để trống  | `validation.required` |
| V02 | I20                | Đúng dạng email | `validation.email`    |

## 8. Sự kiện

| ID  | Loại | Khi nào                             | Xử lý                                                                                                                                                                        |
| --- | ---- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| E01 | api  | Mở danh sách, đổi bộ lọc hoặc trang | Gọi [AD-09-API-01](../../api/admin/AD-09-API-01-list-users.md); lần đầu gọi thêm [AD-11-API-01](../../api/admin/AD-11-API-01-list-roles.md) cho I04 nếu có quyền `role.view` |
| E02 | api  | Mở chi tiết                         | Gọi [AD-09-API-02](../../api/admin/AD-09-API-02-get-user.md)                                                                                                                 |
| E03 | api  | Lưu nhân viên mới                   | Kiểm tra mục 7, gọi [AD-09-API-03](../../api/admin/AD-09-API-03-create-user.md), rồi hiện I24. Đóng I24 phải bấm "Tôi đã lưu mật khẩu"                                       |
| E04 | api  | Lưu khi sửa                         | Gọi [AD-09-API-04](../../api/admin/AD-09-API-04-update-user.md)                                                                                                              |
| E05 | api  | Lưu role                            | Gọi [AD-09-API-08](../../api/admin/AD-09-API-08-assign-roles.md)                                                                                                             |
| E06 | api  | Xác nhận khóa, mở khóa              | Gọi [AD-09-API-06](../../api/admin/AD-09-API-06-lock-user.md) hoặc [AD-09-API-07](../../api/admin/AD-09-API-07-unlock-user.md)                                               |
| E07 | api  | Xác nhận xóa                        | Gọi [AD-09-API-05](../../api/admin/AD-09-API-05-delete-user.md)                                                                                                              |
| E08 | api  | Xác nhận cấp lại mật khẩu           | Gọi [AD-09-API-09](../../api/admin/AD-09-API-09-reset-password.md), rồi hiện I24                                                                                             |
| E09 | api  | Xác nhận đăng xuất mọi thiết bị     | Gọi [AD-09-API-10](../../api/admin/AD-09-API-10-revoke-sessions.md)                                                                                                          |

## 9. API sử dụng

| API ID                                                                                                                 | Dùng ở sự kiện | Trường gửi lên lấy từ đâu |
| ---------------------------------------------------------------------------------------------------------------------- | -------------- | ------------------------- |
| [AD-09-API-01](../../api/admin/AD-09-API-01-list-users.md) Danh sách                                                   | E01            | I02, I03, I04, trang      |
| [AD-11-API-01](../../api/admin/AD-11-API-01-list-roles.md) Role                                                        | E01            | Cho I04                   |
| [AD-11-API-07](../../api/admin/AD-11-API-07-list-assignable-roles.md) Role gán được                                    | Mở I22         | Không gửi gì              |
| [AD-09-API-02](../../api/admin/AD-09-API-02-get-user.md) Chi tiết                                                      | E02            | `id` trên URL             |
| [AD-09-API-03](../../api/admin/AD-09-API-03-create-user.md) Thêm                                                       | E03            | I20, I21, I22             |
| [AD-09-API-04](../../api/admin/AD-09-API-04-update-user.md) Sửa                                                        | E04            | I20, I21, `lock_version`  |
| [AD-09-API-08](../../api/admin/AD-09-API-08-assign-roles.md) Đổi role                                                  | E05            | I22, `lock_version`       |
| [AD-09-API-06](../../api/admin/AD-09-API-06-lock-user.md), [AD-09-API-07](../../api/admin/AD-09-API-07-unlock-user.md) | E06            | `id`; khóa thì thêm I23   |
| [AD-09-API-05](../../api/admin/AD-09-API-05-delete-user.md) Xóa                                                        | E07            | `id`, `lock_version`      |
| [AD-09-API-09](../../api/admin/AD-09-API-09-reset-password.md) Cấp lại mật khẩu                                        | E08            | `id`                      |
| [AD-09-API-10](../../api/admin/AD-09-API-10-revoke-sessions.md) Đăng xuất                                              | E09            | `id`                      |

## 10. Thông báo

| Message key                                                                  | Nội dung                                                 | Hiện ở đâu    |
| ---------------------------------------------------------------------------- | -------------------------------------------------------- | ------------- |
| `user.created`, `user.saved`, `user.locked`, `user.unlocked`, `user.deleted` | Đã tạo nhân viên; Đã lưu; Đã khóa; Đã mở khóa; Đã xóa    | Thông báo nổi |
| `business.cannot_change_self`                                                | Không thể tự thay đổi tài khoản của mình                 | Thông báo nổi |
| `business.last_super_admin`                                                  | Phải còn ít nhất một quản trị cấp cao                    | Thông báo nổi |
| `business.permission_escalation`                                             | Không thể cho quyền mà bạn không có                      | Dưới ô role   |
| `business.user_has_data`                                                     | Người này đã có shop hoặc đơn hàng. Hãy khóa thay vì xóa | Thông báo nổi |

## 11. Trạng thái và lỗi

| Tình huống     | Giao diện                                                                                  |
| -------------- | ------------------------------------------------------------------------------------------ |
| Đang tải       | Giữ dữ liệu cũ, bảng mờ đi                                                                 |
| Tải lỗi        | Khung lỗi, có nút Thử lại                                                                  |
| Rỗng           | "Không có người dùng nào"                                                                  |
| 403 giữa chừng | Quyền vừa bị thu hồi: gọi lại [AUTH-API-05](../../api/auth/AUTH-API-05-me.md), vẽ lại menu |
| 409            | Thông báo nổi, tải lại dữ liệu                                                             |

## 12. Liên quan

- Quy tắc: [USER-01 → USER-09](../../business-rules/02-identity.md), [ROLE-05](../../business-rules/02-identity.md)
- Test case: TC-USER-001 → TC-USER-006
- Task: M2-UI-04

## 13. Chưa chốt

| #   | Câu hỏi  | Giả định đang dùng |
| --- | -------- | ------------------ |
| -   | Không có | -                  |
