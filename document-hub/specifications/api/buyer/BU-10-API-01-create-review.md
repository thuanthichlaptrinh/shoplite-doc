# BU-10-API-01: Viết đánh giá

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | BU-10-API-01 |
| Khu vực    | buyer        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                            |
| ------------------- | --------------------------------------------------- |
| Màn hình dùng       | [BU-10](../../screen/buyer/BU-10-review.md)         |
| Module / bảng chính | `t_review`, module chưa chốt                        |
| Loại                | Ghi                                                 |
| Idempotency         | Không cần key. Unique theo dòng hàng chặn gửi trùng |
| Chống ghi đè        | Không áp dụng                                       |

### 3.2 Mô tả

Đánh giá một món trong đơn đã nhận.

## 4. Endpoint

### 4.1 Endpoint

```http
POST /api/v1/buyer/order-items/{id}/review
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

| Tên  | Kiểu    | Mô tả               |
| ---- | ------- | ------------------- |
| `id` | integer | Dòng hàng trong đơn |

### 4.4 Query parameter

Không áp dụng.

## 5. Request body

### 5.1 Ví dụ

```json
{ "rating": 5, "content": "Vải mềm, đúng cỡ." }
```

### 5.2 Định nghĩa trường

| Trường    | Cột DB    | Kiểu    | Bắt buộc | Cho null | Quy tắc                   |
| --------- | --------- | ------- | -------- | -------- | ------------------------- |
| `rating`  | `rating`  | integer | Có       | Không    | 1 tới 5                   |
| `content` | `content` | string  | Có       | Không    | Tối đa 1000. Được để rỗng |

### 5.3 Enum

Không áp dụng.

### 5.4 Upload file

Không áp dụng.

## 6. Response

### 6.1 Thành công

`201`

```json
{
  "data": {
    "id": 70,
    "rating": 5,
    "content": "Vải mềm, đúng cỡ.",
    "buyer_name": "N***u",
    "variant_name": "S",
    "created_at": "2027-01-05T03:00:00.000Z"
  }
}
```

### 6.2 Định nghĩa trường

Như một phần tử của [BU-04-API-02](BU-04-API-02-list-reviews.md).

### 6.3 Mã lỗi

| Status | `code`                     | Khi nào                                          | `field` / `message_key`            | Frontend xử lý               |
| ------ | -------------------------- | ------------------------------------------------ | ---------------------------------- | ---------------------------- |
| 400    | `BAD_REQUEST`              | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                                  | Thông báo lỗi chung          |
| 400    | `BAD_REQUEST`              | JSON hỏng                                        | -                                  | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`                | Không tồn tại, hoặc ngoài phạm vi ở mục 9        | -                                  | Thông báo, tải lại danh sách |
| 422    | `VALIDATION_FAILED`        | Sai quy tắc 5.2 hoặc có trường lạ                | Tên trường / `validation.*`        | Lỗi dưới ô                   |
| 409    | `INVALID_STATE_TRANSITION` | Đơn chưa ở trạng thái `DELIVERED`                | -                                  | Thông báo, tải lại đơn       |
| 422    | `BUSINESS_RULE_CONFLICT`   | Món này đã đánh giá                              | `id` / `business.already_reviewed` | Thông báo, tải lại đơn       |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

| Mã                                                                                               | Áp dụng thế nào ở API này |
| ------------------------------------------------------------------------------------------------ | ------------------------- |
| [REV-01](../../business-rules/06-engagement.md), [REV-02](../../business-rules/06-engagement.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò | Phạm vi dữ liệu      |
| ------- | -------------------- |
| `BUYER` | Chỉ dữ liệu của mình |

## 10. Xử lý

### 10.1 Các bước

Cộng `rating_sum` và `rating_count` ở sản phẩm bằng phép cộng ngay trong câu UPDATE. Nhờ vậy danh sách sản phẩm lọc và hiện điểm mà không phải tính trung bình mỗi lần.

### 10.2 Transaction và khóa

Một transaction: thêm đánh giá và cộng điểm. Gửi trùng bị unique index trên `order_item_id` chặn.

### 10.3 Bảng đọc và ghi

| Bảng                      | Thao tác                            | Điều kiện              |
| ------------------------- | ----------------------------------- | ---------------------- |
| `t_order_item`, `t_order` | SELECT                              | `id`, `buyer_id`       |
| `t_review`                | INSERT                              | Unique `order_item_id` |
| `mst_product`             | UPDATE `rating_sum`, `rating_count` | Qua `catalog`          |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Cần thử: đơn đang giao; gửi hai lần cùng lúc.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                          | Giả định đang dùng |
| --- | -------------------------------- | ------------------ |
| 1   | Có sửa, xóa đánh giá được không? | Không              |
| 2   | Có hạn đánh giá không?           | Không              |
