# BU-05: Giỏ hàng

## 1. Thông tin màn hình

| Hạng mục   | Nội dung |
| ---------- | -------- |
| Screen ID  | BU-05    |
| App        | buyer    |
| Đường dẫn  | `/cart`  |
| Người dùng | BUYER    |
| Milestone  | M4       |
| Trạng thái | Nháp     |

## 2. Mục đích

Người mua xem lại các món, chỉnh số lượng, chọn món muốn đặt.

## 3. Điều kiện truy cập

Cần đăng nhập. Chưa đăng nhập thì sang [BU-03](BU-03-login.md), xong quay lại đúng trang này.

## 4. Di chuyển màn hình

| Từ                               | Hành động          | Tới                                             |
| -------------------------------- | ------------------ | ----------------------------------------------- |
| Thanh đầu trang                  | Bấm biểu tượng giỏ | BU-05                                           |
| [BU-04](BU-04-product-detail.md) | Mua ngay           | BU-05, món đó đã được chọn                      |
| I07                              | Mua hàng           | [BU-06](BU-06-checkout.md), với các món đã chọn |

## 5. Bố cục

![Giỏ hàng](../../../project-overview/images/BU-05.webp)

## 6. Thành phần

### Nội dung

| ID  | Tên                  | Loại                                  | Input | Bắt buộc | Mặc định   | Nguồn               | Mô tả                                                  |
| --- | -------------------- | ------------------------------------- | ----- | -------- | ---------- | ------------------- | ------------------------------------------------------ |
| I01 | Chọn cả shop         | Ô đánh dấu                            | Có    | -        | Trống      | -                   | Có trạng thái chọn một phần                            |
| I02 | Chọn món             | Ô đánh dấu                            | Có    | -        | Trống      | `is_available`      | Món không mua được thì khóa                            |
| I03 | Món                  | Ảnh, tên, phân loại, đơn giá, số tiền | -     | -        | -          | `items[]`           | Không mua được thì ghi lý do theo `unavailable_reason` |
| I04 | Số lượng             | Ô số có nút cộng trừ                  | Có    | Có       | `quantity` | `quantity`, `stock` | 1 tới số nhỏ hơn giữa tồn kho và 99                    |
| I05 | Xóa, Xóa mục đã chọn | Nút                                   | -     | -        | -          | -                   |                                                        |
| I06 | Tổng thanh toán      | Chữ                                   | -     | -        | 0          | Tính từ món đã chọn | Chỉ để xem; server tính lại khi đặt                    |
| I07 | Mua hàng             | Nút, dính đáy màn hình                | -     | -        | -          | -                   | Khóa khi chưa chọn món nào                             |

## 7. Validation

| ID  | Thành phần | Điều kiện                                                      | Message key |
| --- | ---------- | -------------------------------------------------------------- | ----------- |
| V01 | I04        | Số nguyên trong khoảng cho phép; gõ quá thì tự về mức cao nhất | -           |

## 8. Sự kiện

| ID  | Loại   | Khi nào                   | Xử lý                                                                                                                                        |
| --- | ------ | ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| E01 | api    | Mở màn hình, quay lại tab | Gọi [BU-05-API-01](../../api/buyer/BU-05-API-01-get-cart.md)                                                                                 |
| E02 | api    | Đổi số lượng              | Đổi ngay trên màn hình, chờ 400 ms không bấm tiếp rồi gọi [BU-05-API-03](../../api/buyer/BU-05-API-03-update-item.md). Lỗi thì trả lại số cũ |
| E03 | api    | Xóa một món               | Gọi [BU-05-API-04](../../api/buyer/BU-05-API-04-remove-item.md)                                                                              |
| E04 | api    | Xóa mục đã chọn           | Gọi [BU-05-API-05](../../api/buyer/BU-05-API-05-remove-items.md)                                                                             |
| E05 | screen | Mua hàng                  | Chờ E02 đang chạy xong, rồi sang BU-06 kèm các `id` đã chọn                                                                                  |

## 9. API sử dụng

| API ID                                                                    | Dùng ở sự kiện | Trường gửi lên lấy từ đâu |
| ------------------------------------------------------------------------- | -------------- | ------------------------- |
| [BU-05-API-01](../../api/buyer/BU-05-API-01-get-cart.md) Xem giỏ          | E01            | Không gửi gì              |
| [BU-05-API-03](../../api/buyer/BU-05-API-03-update-item.md) Đổi số lượng  | E02            | `id` dòng, I04            |
| [BU-05-API-04](../../api/buyer/BU-05-API-04-remove-item.md) Bỏ món        | E03            | `id` dòng                 |
| [BU-05-API-05](../../api/buyer/BU-05-API-05-remove-items.md) Bỏ nhiều món | E04            | `id` các dòng đã chọn     |

## 10. Thông báo

| Message key                 | Nội dung                       | Hiện ở đâu |
| --------------------------- | ------------------------------ | ---------- |
| `business.not_enough_stock` | Chỉ còn {{available}} sản phẩm | Dưới món   |
| `cart.reason_OWN_SHOP`      | Đây là sản phẩm của shop bạn   | Dưới món   |

## 11. Trạng thái và lỗi

| Tình huống                | Giao diện                                      |
| ------------------------- | ---------------------------------------------- |
| Đang tải                  | Khung tải                                      |
| Tải lỗi                   | Khung lỗi, có nút Thử lại                      |
| Giỏ trống                 | "Giỏ hàng của bạn còn trống", nút Mua sắm ngay |
| Món hết hàng khi đang xem | Tự bỏ chọn, ghi lý do                          |

## 12. Liên quan

- Quy tắc: [CART-01 → CART-05](../../business-rules/04-ordering.md), [ORD-01](../../business-rules/04-ordering.md)
- Task: M4-UI-01

**Cần sửa khi nối API:**

- Thay giỏ trong trình duyệt bằng API, xóa khóa `shoplite-cart` cũ.
- Nút Mua hàng đang báo "sắp có". Nối sang BU-06.

## 13. Chưa chốt

| #   | Câu hỏi  | Giả định đang dùng |
| --- | -------- | ------------------ |
| -   | Không có | -                  |
