> Mẫu đặc tả màn hình (frontend). Dòng bắt đầu bằng `>` là hướng dẫn, xóa khi viết thật. Giữ nguyên số mục; mục không dùng thì ghi `Không áp dụng`. Chi tiết request và response nằm ở API spec, ở đây chỉ dẫn link.

# <SCREEN-ID>: <Tên màn hình>

## 1. Thông tin màn hình

| Hạng mục   | Nội dung                                      |
| ---------- | --------------------------------------------- |
| Screen ID  | AD-00                                         |
| App        | admin / seller / buyer                        |
| Đường dẫn  | `/...`                                        |
| Người dùng | Nhân viên có quyền … / SELLER / BUYER / Khách |
| Milestone  | M0                                            |
| Trạng thái | Nháp / Đã chốt / Đã làm                       |

## 2. Mục đích

> Một tới ba câu: người dùng vào đây để làm gì.

## 3. Điều kiện truy cập

> Cần đăng nhập không, vai trò nào, dữ liệu phải có sẵn. Không thỏa thì chuyển đi đâu.

## 4. Di chuyển màn hình

| Từ  | Hành động | Tới |
| --- | --------- | --- |
|     |           |     |

## 5. Bố cục

> Ảnh, link Figma hoặc khung chữ.

## 6. Thành phần

> Input: có cho nhập không. Nguồn: field của API, hoặc `-`.

| ID  | Tên | Loại | Input | Bắt buộc | Mặc định | Nguồn | Mô tả |
| --- | --- | ---- | ----- | -------- | -------- | ----- | ----- |
| I01 |     |      |       |          |          |       |       |

## 7. Validation

> Chỉ kiểm tra ở giao diện. Server luôn kiểm tra lại.

| ID  | Thành phần | Điều kiện | Message key           |
| --- | ---------- | --------- | --------------------- |
| V01 | I01        |           | `validation.required` |

## 8. Sự kiện

> Loại: `screen` chỉ đổi giao diện, `api` có gọi API.

| ID  | Loại | Khi nào     | Xử lý                         |
| --- | ---- | ----------- | ----------------------------- |
| E01 | api  | Mở màn hình | Gọi [<API-ID>](../../api/...) |

## 9. API sử dụng

| API ID | Dùng ở sự kiện | Trường gửi lên lấy từ đâu |
| ------ | -------------- | ------------------------- |
|        | E01            |                           |

## 10. Thông báo

| Message key | Nội dung | Hiện ở đâu |
| ----------- | -------- | ---------- |
|             |          |            |

## 11. Trạng thái và lỗi

> Đang tải, rỗng, lỗi tải, 401, 403, 404, 409, 422. Chỉ ghi cách xử lý riêng của màn này.

| Tình huống | Giao diện |
| ---------- | --------- |
|            |           |

## 12. Liên quan

> Quy tắc nghiệp vụ, test case, task.

## 13. Chưa chốt

| #   | Câu hỏi | Giả định đang dùng |
| --- | ------- | ------------------ |
