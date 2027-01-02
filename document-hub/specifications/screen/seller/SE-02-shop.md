# SE-02: Mở shop, hồ sơ shop

## 1. Thông tin màn hình

| Hạng mục   | Nội dung                   |
| ---------- | -------------------------- |
| Screen ID  | SE-02                      |
| App        | seller                     |
| Đường dẫn  | `/open-shop`, `/shop`      |
| Người dùng | Người đã đăng nhập; SELLER |
| Milestone  | M3                         |
| Trạng thái | Đã làm                     |

## 2. Mục đích

Người mới nhập vài thông tin để mở shop và bán được ngay. Chủ shop quay lại đây để sửa hồ sơ. Hai đường dẫn dùng chung một form.

## 3. Điều kiện truy cập

`/open-shop`: đã đăng nhập, chưa có shop; có rồi thì sang [SE-07](SE-07-dashboard.md). `/shop`: đã có shop.

## 4. Di chuyển màn hình

| Từ                      | Hành động         | Tới                         |
| ----------------------- | ----------------- | --------------------------- |
| [SE-01](SE-01-login.md) | Chưa có shop      | `/open-shop`                |
| `/open-shop`            | Mở shop xong      | [SE-07](SE-07-dashboard.md) |
| Menu trái               | Chọn "Hồ sơ shop" | `/shop`                     |

## 5. Bố cục

![Mở shop, hồ sơ shop](../../../project-overview/images/SE-02.webp)

## 6. Thành phần

### Form

| ID  | Tên          | Loại               | Input | Bắt buộc | Mặc định | Nguồn         | Mô tả                                          |
| --- | ------------ | ------------------ | ----- | -------- | -------- | ------------- | ---------------------------------------------- |
| I01 | Tên shop     | Ô nhập             | Có    | Có       | Rỗng     | `name`        | Tối đa 100 ký tự, có đếm                       |
| I02 | Nơi gửi hàng | Ô chọn có tìm kiếm | Có    | Có       | Trống    | `location`    | 6 thành phố cố định                            |
| I03 | Giới thiệu   | Ô nhiều dòng       | Có    | Không    | Rỗng     | `description` | Tối đa 500 ký tự, có đếm                       |
| I04 | Mở shop, Lưu | Nút                | -     | -        | -        | -             |                                                |
| I05 | Đăng xuất    | Nút                | -     | -        | -        | -             | Chỉ ở `/open-shop`, để đổi sang tài khoản khác |

### Chỉ ở `/shop`

| ID  | Tên               | Loại            | Input | Bắt buộc | Mặc định | Nguồn    | Mô tả                                                              |
| --- | ----------------- | --------------- | ----- | -------- | -------- | -------- | ------------------------------------------------------------------ |
| I10 | Người mua sẽ thấy | Khung xem trước | -     | -        | -        | Form     | Đổi theo khi đang gõ                                               |
| I11 | Trạng thái        | Nhãn            | -     | -        | -        | `status` | Bị khóa thì giải thích: sản phẩm không hiện, đơn cũ vẫn xử lý được |

## 7. Validation

| ID  | Thành phần | Điều kiện                                 | Message key           |
| --- | ---------- | ----------------------------------------- | --------------------- |
| V01 | I01, I02   | Không để trống, không chỉ có khoảng trắng | `validation.required` |

## 8. Sự kiện

| ID  | Loại | Khi nào     | Xử lý                                                                                                                                                                            |
| --- | ---- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| E01 | api  | Mở `/shop`  | Gọi [SE-02-API-01](../../api/seller/SE-02-API-01-get-my-shop.md)                                                                                                                 |
| E02 | api  | Bấm Mở shop | Kiểm tra mục 7, gọi [SE-02-API-02](../../api/seller/SE-02-API-02-open-shop.md), rồi [AUTH-API-03](../../api/auth/AUTH-API-03-refresh.md) để nhận vai trò `SELLER`, rồi vào SE-07 |
| E03 | api  | Bấm Lưu     | Kiểm tra mục 7, gọi [SE-02-API-03](../../api/seller/SE-02-API-03-update-shop.md) với `lock_version` lúc mở form                                                                  |

## 9. API sử dụng

| API ID                                                                    | Dùng ở sự kiện | Trường gửi lên lấy từ đâu     |
| ------------------------------------------------------------------------- | -------------- | ----------------------------- |
| [SE-02-API-01](../../api/seller/SE-02-API-01-get-my-shop.md) Shop của tôi | E01            | Không gửi gì                  |
| [SE-02-API-02](../../api/seller/SE-02-API-02-open-shop.md) Mở shop        | E02            | I01, I02, I03                 |
| [AUTH-API-03](../../api/auth/AUTH-API-03-refresh.md) Đổi token            | E02            | Cookie                        |
| [SE-02-API-03](../../api/seller/SE-02-API-03-update-shop.md) Sửa shop     | E03            | I01, I02, I03, `lock_version` |

## 10. Thông báo

| Message key                    | Nội dung             | Hiện ở đâu    |
| ------------------------------ | -------------------- | ------------- |
| `shop.opened`                  | Đã mở shop           | Thông báo nổi |
| `shop.saved`                   | Đã lưu hồ sơ shop    | Thông báo nổi |
| `business.shop_already_opened` | Bạn đã có shop       | Thông báo nổi |
| `validation.unique`            | Giá trị đã được dùng | Dưới ô tên    |

## 11. Trạng thái và lỗi

| Tình huống     | Giao diện                    |
| -------------- | ---------------------------- |
| Tải lỗi        | Khung lỗi, có nút Thử lại    |
| 422 tên trùng  | Lỗi dưới ô tên               |
| 422 đã có shop | Chuyển thẳng sang SE-07      |
| 409            | Thông báo nổi, tải lại hồ sơ |

## 12. Liên quan

- Quy tắc: [SHOP-01 → SHOP-04](../../business-rules/03-shop.md), [SHOP-07](../../business-rules/03-shop.md)
- Test case: TC-SHOP-002, TC-SHOP-008, TC-SHOP-009
- Task: M3-UI-01

## 13. Chưa chốt

| #   | Câu hỏi                    | Giả định đang dùng                                      |
| --- | -------------------------- | ------------------------------------------------------- |
| 1   | Nơi gửi chỉ có 6 thành phố | Đủ cho dữ liệu mẫu, mở rộng thành 34 tỉnh thành khi cần |
