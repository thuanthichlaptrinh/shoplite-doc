# AD-06-API-03: Sửa đợt flash sale

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-06-API-03 |
| Khu vực    | admin        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                              |
| ------------------- | ----------------------------------------------------- |
| Màn hình dùng       | [AD-06](../../screen/admin/AD-06-flash-sale.md)       |
| Module / bảng chính | `t_flash_sale`, `t_flash_sale_item`, module chưa chốt |
| Loại                | Ghi                                                   |
| Idempotency         | Không áp dụng                                         |
| Chống ghi đè        | `lock_version`                                        |

### 3.2 Mô tả

Sửa đợt chưa bắt đầu. Đang chạy thì chỉ hủy được.

## 4. Endpoint

### 4.1 Endpoint

```http
PUT /api/v1/admin/flash-sales/{id}
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

| Tên  | Kiểu    | Mô tả                |
| ---- | ------- | -------------------- |
| `id` | integer | Bản ghi cần thao tác |

### 4.4 Query parameter

Không áp dụng.

## 5. Request body

### 5.1 Ví dụ

```json
{
  "name": "Giờ vàng 20h",
  "starts_at": "2027-01-01T13:00:00.000Z",
  "ends_at": "2027-01-01T15:00:00.000Z",
  "items": [{ "variant_id": 310, "sale_price": 59000, "quantity": 100 }],
  "lock_version": 0
}
```

### 5.2 Định nghĩa trường

| Trường                 | Cột DB              | Kiểu     | Bắt buộc | Cho null | Quy tắc                                                         |
| ---------------------- | ------------------- | -------- | -------- | -------- | --------------------------------------------------------------- |
| `name`                 | `name`              | string   | Có       | Không    | Tối đa 100                                                      |
| `starts_at`, `ends_at` | Cùng tên            | datetime | Có       | Không    | Bắt đầu sau hiện tại ít nhất 10 phút; dài từ 15 phút tới 24 giờ |
| `items`                | `t_flash_sale_item` | array    | Có       | Không    | 1 tới 100, không trùng biến thể                                 |
| `items[].variant_id`   | `variant_id`        | integer  | Có       | Không    | Người mua thấy được                                             |
| `items[].sale_price`   | `sale_price`        | integer  | Có       | Không    | Từ 1, nhỏ hơn giá hiện tại                                      |
| `items[].quantity`     | `quantity`          | integer  | Có       | Không    | Từ 1, không quá tồn kho hiện tại                                |
| `lock_version`         | `lock_version`      | integer  | Có       | Không    | Đúng số đã đọc                                                  |

### 5.3 Enum

Không áp dụng.

### 5.4 Upload file

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{
  "data": {
    "id": 8,
    "name": "Giờ vàng 20h",
    "status": "UPCOMING",
    "starts_at": "2027-01-01T13:00:00.000Z",
    "ends_at": "2027-01-01T15:00:00.000Z",
    "items": [
      {
        "id": 81,
        "variant_id": 310,
        "product_name": "Áo thun cotton cổ tròn",
        "variant_name": "S",
        "sale_price": 59000,
        "quantity": 100,
        "sold": 0
      }
    ],
    "lock_version": 1
  }
}
```

### 6.2 Định nghĩa trường

Như [AD-06-API-02](AD-06-API-02-create-flash-sale.md).

### 6.3 Mã lỗi

| Status | `code`                      | Khi nào                                              | `field` / `message_key`                          | Frontend xử lý               |
| ------ | --------------------------- | ---------------------------------------------------- | ------------------------------------------------ | ---------------------------- |
| 400    | `BAD_REQUEST`               | `id` không phải số                                   | -                                                | Thông báo lỗi chung          |
| 400    | `BAD_REQUEST`               | JSON hỏng                                            | -                                                | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`                 | Không tồn tại, hoặc ngoài phạm vi ở mục 9            | -                                                | Thông báo, tải lại danh sách |
| 409    | `INVALID_STATE_TRANSITION`  | Trạng thái hiện tại không cho phép, xem mục 8.1      | -                                                | Thông báo, tải lại dữ liệu   |
| 409    | `DB_OPTIMISTIC_LOCK_FAILED` | `lock_version` đã cũ                                 | `lock_version` / `optimistic_lock`               | Thông báo, tải lại dữ liệu   |
| 422    | `VALIDATION_FAILED`         | Sai quy tắc 5.2 hoặc có trường lạ                    | Tên trường / `validation.*`                      | Lỗi dưới ô                   |
| 422    | `BUSINESS_RULE_CONFLICT`    | Trùng giờ với đợt khác                               | `starts_at` / `business.flash_sale_overlap`      | Lỗi dưới ô                   |
| 422    | `BUSINESS_RULE_CONFLICT`    | Món không bán, giá không thấp hơn, hoặc vượt tồn kho | `items.0.*` / `business.flash_sale_item_invalid` | Lỗi ở dòng đó                |

## 7. Validation

Theo 5.2, sau đó tới điều kiện ở 6.3.

## 8. Quy tắc nghiệp vụ

| Mã                                                     | Áp dụng thế nào ở API này |
| ------------------------------------------------------ | ------------------------- |
| [FS-01 → FS-04](../../business-rules/07-flash-sale.md) | Áp dụng đầy đủ            |

### 8.1 Chuyển trạng thái

| Trạng thái hiện tại   | Hành động | Trạng thái mới |
| --------------------- | --------- | -------------- |
| `UPCOMING`            | Tới giờ   | `RUNNING`      |
| `RUNNING`             | Hết giờ   | `ENDED`        |
| `UPCOMING`, `RUNNING` | Hủy       | `CANCELLED`    |

## 9. Phân quyền

| Vai trò                                | Phạm vi dữ liệu |
| -------------------------------------- | --------------- |
| Nhân viên có quyền `flash_sale.manage` | Toàn sàn        |

## 10. Xử lý

### 10.1 Các bước

Kiểm tra `starts_at > now()` ngay trong câu UPDATE. Chống trùng giờ bằng ràng buộc `EXCLUDE USING gist (tstzrange(starts_at, ends_at) WITH &&) WHERE (cancelled_at IS NULL)`. Kiểm tra bằng SELECT trước khi ghi sẽ lọt khi hai admin cùng tạo.

### 10.2 Transaction và khóa

Một transaction: sửa đợt, ghi lại danh sách món.

### 10.3 Bảng đọc và ghi

| Bảng                | Thao tác       | Điều kiện                                                         |
| ------------------- | -------------- | ----------------------------------------------------------------- |
| `t_flash_sale`      | UPDATE         | `id`, `lock_version`, `starts_at > now()`, `cancelled_at IS NULL` |
| `t_flash_sale_item` | Xóa và ghi lại | `flash_sale_id`                                                   |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Ghi `updated_by`.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Chưa có test case riêng.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                                                                       | Giả định đang dùng                                    |
| --- | --------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| 1   | Lấy danh sách biến thể để chọn từ đâu? [AD-02-API-02](AD-02-API-02-get-product.md) bị gỡ ở M3 | Nếu duyệt màn này thì giữ lại API đó, thêm `variants` |
| 2   | Admin đặt giá sale cho hàng của shop, ai chịu phần chênh lệch?                                | Coi như shop đã đồng ý ngoài hệ thống                 |
