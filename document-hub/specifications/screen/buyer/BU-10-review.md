# BU-10: Viết đánh giá

## 1. Thông tin màn hình

| Hạng mục   | Nội dung                      |
| ---------- | ----------------------------- |
| Screen ID  | BU-10                         |
| App        | buyer                         |
| Đường dẫn  | `Hộp thoại trong /orders/:id` |
| Người dùng | BUYER                         |
| Milestone  | M6                            |
| Trạng thái | Nháp                          |

## 2. Mục đích

Người mua chấm sao và nhận xét từng món đã nhận.

## 3. Điều kiện truy cập

Cần đăng nhập. Chưa đăng nhập thì sang [BU-03](BU-03-login.md), xong quay lại đúng trang này.

## 4. Di chuyển màn hình

| Từ                                                           | Hành động        | Tới             |
| ------------------------------------------------------------ | ---------------- | --------------- |
| [BU-08](BU-08-order-detail.md), [BU-07](BU-07-order-list.md) | Bấm "Đánh giá"   | BU-10           |
| BU-10                                                        | Gửi xong mọi món | Đóng, về màn cũ |

## 5. Bố cục

Chưa có giao diện.

Hộp thoại ở giữa màn hình, mỗi món một khung.

## 6. Thành phần

### Mỗi món chưa đánh giá

| ID  | Tên      | Loại                | Input | Bắt buộc | Mặc định | Nguồn     | Mô tả                                                   |
| --- | -------- | ------------------- | ----- | -------- | -------- | --------- | ------------------------------------------------------- |
| I01 | Món      | Ảnh, tên, phân loại | -     | -        | -        | `items[]` |                                                         |
| I02 | Số sao   | Chọn 1 tới 5        | Có    | Có       | Trống    | `rating`  | Không chọn sẵn 5 sao, để điểm phản ánh đúng ý người mua |
| I03 | Nhận xét | Ô nhiều dòng        | Có    | Không    | Rỗng     | `content` | Tối đa 1000, có đếm                                     |
| I04 | Gửi      | Nút                 | -     | -        | -        | -         | Riêng cho từng món                                      |

## 7. Validation

| ID  | Thành phần | Điều kiện | Message key           |
| --- | ---------- | --------- | --------------------- |
| V01 | I02        | Phải chọn | `validation.required` |

## 8. Sự kiện

| ID  | Loại | Khi nào | Xử lý                                                                                                                 |
| --- | ---- | ------- | --------------------------------------------------------------------------------------------------------------------- |
| E01 | api  | Bấm Gửi | Kiểm tra mục 7, gọi [BU-10-API-01](../../api/buyer/BU-10-API-01-create-review.md). Xong thì món đó hiện "Đã đánh giá" |

## 9. API sử dụng

| API ID                                                            | Dùng ở sự kiện | Trường gửi lên lấy từ đâu |
| ----------------------------------------------------------------- | -------------- | ------------------------- |
| [BU-10-API-01](../../api/buyer/BU-10-API-01-create-review.md) Gửi | E01            | `id` dòng hàng, I02, I03  |

## 10. Thông báo

| Message key   | Nội dung               | Hiện ở đâu    |
| ------------- | ---------------------- | ------------- |
| `review.sent` | Cảm ơn bạn đã đánh giá | Thông báo nổi |

## 11. Trạng thái và lỗi

| Tình huống      | Giao diện                                       |
| --------------- | ----------------------------------------------- |
| 422 đã đánh giá | Chuyển món sang "Đã đánh giá", không báo lỗi đỏ |
| Mất mạng        | Giữ nội dung đã nhập                            |

## 12. Liên quan

- Quy tắc: [REV-01](../../business-rules/06-engagement.md), [REV-02](../../business-rules/06-engagement.md)
- Task: M6-UI-01

## 13. Chưa chốt

| #   | Câu hỏi  | Giả định đang dùng |
| --- | -------- | ------------------ |
| -   | Không có | -                  |
