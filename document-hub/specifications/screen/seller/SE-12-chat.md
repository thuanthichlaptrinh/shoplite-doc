# SE-12: Tin nhắn

## 1. Thông tin màn hình

| Hạng mục   | Nội dung    |
| ---------- | ----------- |
| Screen ID  | SE-12       |
| App        | seller      |
| Đường dẫn  | `/messages` |
| Người dùng | SELLER      |
| Milestone  | M6, đề xuất |
| Trạng thái | Nháp        |

## 2. Mục đích

Người bán trả lời khách nhanh, có đủ thông tin đơn hàng ngay bên cạnh.

## 3. Điều kiện truy cập

Cần đăng nhập và đã mở shop. Shop bị khóa vẫn đọc được tin cũ, không gửi được.

## 4. Di chuyển màn hình

| Từ                             | Hành động                       | Tới                                            |
| ------------------------------ | ------------------------------- | ---------------------------------------------- |
| Menu trái                      | Chọn "Tin nhắn", có số chưa đọc | SE-12                                          |
| [SE-06](SE-06-order-detail.md) | Nhắn người mua                  | SE-12, đúng hội thoại, kèm sẵn thẻ đơn chờ gửi |
| I20                            | Bấm một đơn                     | [SE-06](SE-06-order-detail.md)                 |

## 5. Bố cục

Chưa có giao diện.

Ba cột trong trang: hội thoại, khung chat, thông tin người mua. Hội thoại đang mở nằm trên thanh địa chỉ (`/messages?id=77`), nên tải lại trang không mất.

## 6. Thành phần

### Danh sách hội thoại

| ID  | Tên               | Loại            | Input | Bắt buộc | Mặc định      | Nguồn               | Mô tả                                     |
| --- | ----------------- | --------------- | ----- | -------- | ------------- | ------------------- | ----------------------------------------- |
| I01 | Tìm, lọc chưa đọc | Ô tìm, công tắc | Có    | Không    | Trống         | `keyword`, `unread` | Theo tên người mua                        |
| I02 | Hội thoại         | Danh sách cuộn  | -     | -        | Tin mới trước | `data[]`            | Tên người mua, tin cuối, giờ, số chưa đọc |

### Khung chat

| ID  | Tên                     | Loại           | Input | Bắt buộc | Mặc định    | Nguồn           | Mô tả                                                                                         |
| --- | ----------------------- | -------------- | ----- | -------- | ----------- | --------------- | --------------------------------------------------------------------------------------------- |
| I10 | Tiêu đề                 | Chữ, liên kết  | -     | -        | -           | Hội thoại       | Tên người mua                                                                                 |
| I11 | Tin nhắn                | Danh sách cuộn | -     | -        | 30 tin cuối | CHAT-API-03     | Gom theo ngày. Tin mình bên phải. Hiện Đang gửi, Đã gửi, Đã xem, hoặc Gửi lỗi kèm nút Gửi lại |
| I12 | Đang gõ                 | Chữ nhỏ        | -     | -        | -           | `typing`        |                                                                                               |
| I13 | Ô nhập                  | Ô nhiều dòng   | Có    | Có       | Rỗng        | `text`          | Tối đa 1000. Enter để gửi, Shift+Enter xuống dòng; không gửi khi đang gõ dấu tiếng Việt       |
| I14 | Ảnh, Sản phẩm, Đơn hàng | Nút            | Có    | Không    | -           | `attachment_id` | Mở ô chọn tương ứng                                                                           |

### Cột bên phải

| ID  | Tên               | Loại      | Input | Bắt buộc | Mặc định       | Nguồn        | Mô tả                                                                 |
| --- | ----------------- | --------- | ----- | -------- | -------------- | ------------ | --------------------------------------------------------------------- |
| I20 | Đơn của người này | Danh sách | -     | -        | 5 đơn mới nhất | SE-05-API-01 | Mã, trạng thái, tổng tiền. Chỉ đơn ở shop mình                        |
| I21 | Câu trả lời mẫu   | Danh sách | Có    | Không    | 3 câu có sẵn   | -            | Bấm để điền vào ô nhập, sửa được trước khi gửi. Lưu trong trình duyệt |

## 7. Validation

| ID  | Thành phần | Điều kiện                                         | Message key             |
| --- | ---------- | ------------------------------------------------- | ----------------------- |
| V01 | I13        | Không chỉ có khoảng trắng; khóa nút Gửi khi trống | -                       |
| V02 | Ảnh        | JPEG, PNG, WebP, tối đa 5 MB                      | `validation.image_type` |

## 8. Sự kiện

| ID  | Loại   | Khi nào                      | Xử lý                                                                                                                                                                     |
| --- | ------ | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| E01 | api    | Mở màn hình                  | Gọi [CHAT-API-01](../../api/chat/CHAT-API-01-list-conversations.md), nối [CHAT-API-07](../../api/chat/CHAT-API-07-realtime.md)                                            |
| E02 | api    | Chọn hội thoại               | Gọi [CHAT-API-03](../../api/chat/CHAT-API-03-list-messages.md), rồi [CHAT-API-05](../../api/chat/CHAT-API-05-mark-read.md) khi tin cuối hiện trên màn hình và tab đang mở |
| E03 | api    | Gửi tin                      | Hiện tin ngay với trạng thái Đang gửi, gọi [CHAT-API-04](../../api/chat/CHAT-API-04-send-message.md). Lỗi thì giữ tin, cho gửi lại với **cùng** `client_message_id`       |
| E04 | api    | Chọn ảnh                     | Gọi [CHAT-API-06](../../api/chat/CHAT-API-06-upload-image.md), rồi E03 với loại `IMAGE`                                                                                   |
| E05 | screen | Có `message.created`         | Ghép theo `client_message_id` để không hiện hai lần. Đang cuộn lên đọc tin cũ thì không tự nhảy xuống, chỉ hiện nút "Tin mới"                                             |
| E06 | api    | Cuộn lên đầu                 | Gọi CHAT-API-03 với `before_id`, giữ nguyên vị trí đang đọc                                                                                                               |
| E07 | api    | Nối lại sau khi mất mạng     | Gọi CHAT-API-01, và CHAT-API-03 với `after_id`                                                                                                                            |
| E08 | api    | Bấm "Nhắn người mua" ở SE-06 | Gọi [CHAT-API-02](../../api/chat/CHAT-API-02-open-conversation.md)                                                                                                        |
| E09 | api    | Chọn hội thoại               | Gọi [SE-05-API-01](../../api/seller/SE-05-API-01-list-orders.md) với `buyer_id`                                                                                           |

## 9. API sử dụng

| API ID                                                                         | Dùng ở sự kiện | Trường gửi lên lấy từ đâu   |
| ------------------------------------------------------------------------------ | -------------- | --------------------------- |
| [CHAT-API-01](../../api/chat/CHAT-API-01-list-conversations.md) Hội thoại      | E01, E07       | `side=SELLER`, I01          |
| [CHAT-API-03](../../api/chat/CHAT-API-03-list-messages.md) Tin nhắn            | E02, E06, E07  | `before_id` hoặc `after_id` |
| [CHAT-API-04](../../api/chat/CHAT-API-04-send-message.md) Gửi                  | E03            | I13 hoặc I14                |
| [CHAT-API-05](../../api/chat/CHAT-API-05-mark-read.md) Đã đọc                  | E02            | `id` tin cuối đang hiện     |
| [CHAT-API-06](../../api/chat/CHAT-API-06-upload-image.md) Tải ảnh              | E04            | File                        |
| [CHAT-API-07](../../api/chat/CHAT-API-07-realtime.md) Kênh đẩy                 | E01, E05       | Access token                |
| [CHAT-API-02](../../api/chat/CHAT-API-02-open-conversation.md) Mở hội thoại    | E08            | `order_id`                  |
| [SE-05-API-01](../../api/seller/SE-05-API-01-list-orders.md) Đơn của người mua | E09            | `buyer_id`, `per_page=5`    |

## 10. Thông báo

Không áp dụng.

## 11. Trạng thái và lỗi

| Tình huống                     | Giao diện                                         |
| ------------------------------ | ------------------------------------------------- |
| Chưa có hội thoại              | "Chưa có khách nào nhắn tin"                      |
| Tải lỗi                        | Khung lỗi, có nút Thử lại                         |
| Mất kết nối                    | Dải báo "Đang kết nối lại…", vẫn đọc được tin cũ  |
| 409 hoặc `can_send` là `false` | Khóa ô nhập: "Hiện không nhắn được cho người này" |
| 429                            | "Bạn gửi hơi nhanh, chờ một chút", giữ nội dung   |

## 12. Liên quan

- Quy tắc: [CHAT-01 → CHAT-10](../../business-rules/06-engagement.md)
- Task: chưa có, thêm khi màn được duyệt

## 13. Chưa chốt

| #   | Câu hỏi                                                                                | Giả định đang dùng                |
| --- | -------------------------------------------------------------------------------------- | --------------------------------- |
| 1   | [SE-05-API-01](../../api/seller/SE-05-API-01-list-orders.md) chưa có bộ lọc `buyer_id` | Thêm ở M6, nếu màn này được duyệt |
| 2   | Shop có nhiều nhân viên cùng trả lời không?                                            | Không, mỗi shop một tài khoản     |
