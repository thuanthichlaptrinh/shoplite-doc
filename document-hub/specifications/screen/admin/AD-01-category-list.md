# AD-01: Quản lý danh mục

## 1. Thông tin màn hình

| Hạng mục   | Nội dung                     |
| ---------- | ---------------------------- |
| Screen ID  | AD-01                        |
| App        | admin                        |
| Đường dẫn  | `/categories`                |
| Người dùng | Nhân viên có `category.view` |
| Milestone  | M1                           |
| Trạng thái | Đã làm                       |

## 2. Mục đích

Admin xem, tìm, thêm, sửa và xóa danh mục sản phẩm. Thêm và sửa mở trong hộp thoại, không sang trang khác.

## 3. Điều kiện truy cập

Cần đăng nhập và có quyền `category.view`. API đã chặn; giao diện chưa có màn đăng nhập (M2-UI-02), nên hiện chỉ chạy bằng dữ liệu mẫu.

## 4. Di chuyển màn hình

| Từ        | Hành động       | Tới   |
| --------- | --------------- | ----- |
| Menu trái | Chọn "Danh mục" | AD-01 |
| `/`       | Tự chuyển       | AD-01 |

## 5. Bố cục

```text
┌──────────┬──────────────────────────────────────────────┐
│ Menu     │ Danh mục                      [+ Thêm danh mục] │
│ Danh mục │ [ Tìm theo tên            🔍 ]                 │
│          │ Tên         Slug        Cập nhật    Thao tác   │
│          │ Điện thoại  dien-thoai  01/01/2027  [Sửa][Xóa] │
│          │                               Tổng 7  < 1 >    │
└──────────┴──────────────────────────────────────────────┘
```

## 6. Thành phần

### Danh sách

| ID  | Tên           | Loại          | Input | Bắt buộc | Mặc định         | Nguồn     | Mô tả                                                   |
| --- | ------------- | ------------- | ----- | -------- | ---------------- | --------- | ------------------------------------------------------- |
| I01 | Thêm danh mục | Nút           | -     | -        | -                | -         | Mở hộp thoại thêm                                       |
| I02 | Tìm theo tên  | Ô tìm kiếm    | Có    | Không    | Rỗng             | `keyword` | Tối đa 100 ký tự, bấm Enter hoặc nút tìm mới chạy       |
| I03 | Bảng danh mục | Bảng          | -     | -        | Sắp theo tên     | `data[]`  | Cột: tên, slug, cập nhật (`DD/MM/YYYY HH:mm`), thao tác |
| I04 | Sửa           | Nút trên dòng | -     | -        | -                | -         | Mở hộp thoại sửa                                        |
| I05 | Xóa           | Nút trên dòng | -     | -        | -                | -         | Mở hộp xác nhận                                         |
| I06 | Phân trang    | Phân trang    | Có    | -        | Trang 1, 20 dòng | `meta`    | Hiện tổng số                                            |

### Hộp thoại thêm, sửa

| ID  | Tên          | Loại               | Input | Bắt buộc | Mặc định | Nguồn       | Mô tả                                                                                                         |
| --- | ------------ | ------------------ | ----- | -------- | -------- | ----------- | ------------------------------------------------------------------------------------------------------------- |
| I10 | Tên          | Ô nhập             | Có    | Có       | Rỗng     | `name`      | Tối đa 100 ký tự                                                                                              |
| I11 | Slug         | Ô nhập             | Có    | Có       | Rỗng     | `slug`      | Tối đa 120 ký tự. Khi thêm mới, tự sinh từ tên cho tới khi người dùng tự sửa. Khi sửa, đổi tên không đổi slug |
| I12 | Danh mục cha | Ô chọn có tìm kiếm | Có    | Không    | Không có | `parent_id` | Để trống là danh mục gốc. Không hiện chính danh mục đang sửa                                                  |
| I13 | Lưu          | Nút                | -     | -        | -        | -           | Khóa khi đang gửi                                                                                             |
| I14 | Hủy          | Nút                | -     | -        | -        | -           | Đóng, không lưu                                                                                               |

## 7. Validation

| ID  | Thành phần | Điều kiện                                | Message key           |
| --- | ---------- | ---------------------------------------- | --------------------- |
| V01 | I10        | Không rỗng, không chỉ có khoảng trắng    | `validation.required` |
| V02 | I11        | Không rỗng                               | `validation.required` |
| V03 | I11        | Chỉ chữ thường không dấu, số, gạch ngang | `validation.format`   |

## 8. Sự kiện

| ID  | Loại   | Khi nào                    | Xử lý                                                                                                                                            |
| --- | ------ | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| E01 | api    | Mở màn hình, đổi trang     | Gọi [AD-01-API-01](../../api/admin/AD-01-API-01-list-categories.md)                                                                              |
| E02 | api    | Tìm theo tên               | Về trang 1, gọi AD-01-API-01                                                                                                                     |
| E03 | api    | Mở hộp thoại, gõ tìm ở I12 | Gọi AD-01-API-01 với `per_page=100` để lấy danh mục cha                                                                                          |
| E04 | api    | Bấm Lưu khi thêm           | Kiểm tra mục 7, gọi AD-01-API-03. Thành công: báo, đóng hộp thoại, tải lại danh sách                                                             |
| E05 | api    | Bấm Lưu khi sửa            | Kiểm tra mục 7, gọi [AD-01-API-04](../../api/admin/AD-01-API-04-update-category.md) với `lock_version` **lúc mở hộp thoại**. Thành công: như E04 |
| E06 | screen | Bấm Xóa                    | Hỏi xác nhận, có nêu tên danh mục                                                                                                                |
| E07 | api    | Xác nhận xóa               | Gọi AD-01-API-05. Thành công: báo, tải lại danh sách                                                                                             |

## 9. API sử dụng

| API ID                                                                    | Dùng ở sự kiện | Trường gửi lên lấy từ đâu                                        |
| ------------------------------------------------------------------------- | -------------- | ---------------------------------------------------------------- |
| [AD-01-API-01](../../api/admin/AD-01-API-01-list-categories.md) Danh sách | E01, E02, E03  | `keyword` ← I02 hoặc I12; `page`, `per_page` ← I06               |
| [AD-01-API-03](../../api/admin/AD-01-API-03-create-category.md) Thêm      | E04            | `name` ← I10, `slug` ← I11, `parent_id` ← I12 (trống gửi `null`) |
| [AD-01-API-04](../../api/admin/AD-01-API-04-update-category.md) Sửa       | E05            | Như trên, thêm `lock_version` của bản ghi đã mở                  |
| [AD-01-API-05](../../api/admin/AD-01-API-05-delete-category.md) Xóa       | E07            | `id`, `lock_version` của dòng                                    |

[AD-01-API-02](../../api/admin/AD-01-API-02-get-category.md) (xem chi tiết) có sẵn nhưng màn này không dùng, vì danh sách đã đủ dữ liệu cho form.

## 10. Thông báo

| Message key                      | Nội dung                                                     | Hiện ở đâu          |
| -------------------------------- | ------------------------------------------------------------ | ------------------- |
| `category.created_success`       | Đã thêm danh mục                                             | Thông báo nổi       |
| `category.updated_success`       | Đã lưu danh mục                                              | Thông báo nổi       |
| `category.deleted_success`       | Đã xóa danh mục                                              | Thông báo nổi       |
| `category.delete_confirm`        | Xóa danh mục "{{name}}"?                                     | Hộp xác nhận        |
| `validation.required`            | Không được để trống                                          | Dưới ô              |
| `validation.format`              | Chỉ dùng chữ thường không dấu, số và dấu gạch ngang          | Dưới ô              |
| `validation.unique`              | Giá trị đã được dùng                                         | Dưới ô slug         |
| `business.parent_not_found`      | Danh mục cha không còn tồn tại                               | Dưới ô danh mục cha |
| `business.category_cycle`        | Không thể đặt danh mục vào chính nó hoặc danh mục con của nó | Dưới ô danh mục cha |
| `business.category_has_children` | Hãy chuyển hoặc xóa các danh mục con trước                   | Thông báo nổi       |
| `business.category_has_products` | Hãy chuyển hoặc xóa các sản phẩm trước                       | Thông báo nổi       |
| `optimistic_lock`                | Dữ liệu đã bị người khác thay đổi. Hãy mở lại và thử lại     | Thông báo nổi       |

## 11. Trạng thái và lỗi

| Tình huống                | Giao diện                                                 |
| ------------------------- | --------------------------------------------------------- |
| Đang tải                  | Bảng hiện trạng thái tải, giữ dữ liệu cũ khi đổi trang    |
| Không có dữ liệu          | Bảng rỗng                                                 |
| Tải danh sách lỗi         | Khung lỗi thay cho bảng, có nút Thử lại                   |
| 422 có trường khớp ô nhập | Lỗi hiện dưới ô, hộp thoại vẫn mở                         |
| 409 khi sửa               | Thông báo nổi, hộp thoại vẫn mở, danh sách tải lại ở dưới |
| Lỗi khi xóa               | Thông báo nổi, hộp xác nhận đóng, danh sách tải lại       |

## 12. Liên quan

- Quy tắc: [CAT-01 → CAT-05, PRD-05](../../business-rules/01-catalog.md)
- Test case: [Danh mục](../../../../testing/test-case/03-category.md)
- Task: M1-UI-02

## 13. Chưa chốt

Không có.
