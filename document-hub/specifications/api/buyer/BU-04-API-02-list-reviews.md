# BU-04-API-02: Đánh giá của sản phẩm

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | BU-04-API-02 |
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
| Màn hình dùng       | [BU-04](../../screen/buyer/BU-04-product-detail.md) |
| Module / bảng chính | `t_review`, module chưa chốt                        |
| Loại                | Đọc                                                 |
| Idempotency         | Không áp dụng                                       |
| Chống ghi đè        | Không áp dụng                                       |

### 3.2 Mô tả

Trả đánh giá của một sản phẩm, mới nhất trước.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/buyer/products/{id}/reviews
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

| Tên  | Kiểu    | Mô tả    |
| ---- | ------- | -------- |
| `id` | integer | Sản phẩm |

### 4.4 Query parameter

| Tên        | Kiểu    | Bắt buộc | Mặc định | Quy tắc                  |
| ---------- | ------- | -------- | -------- | ------------------------ |
| `page`     | integer | Không    | 1        | Từ 1                     |
| `per_page` | integer | Không    | 10       | 1 tới 50                 |
| `rating`   | integer | Không    | -        | 1 tới 5, đúng số sao này |

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{
  "data": [
    {
      "id": 70,
      "rating": 5,
      "content": "Vải mềm, đúng cỡ.",
      "buyer_name": "N***u",
      "variant_name": "S",
      "created_at": "2027-01-05T03:00:00.000Z"
    }
  ],
  "meta": { "total": 25, "page": 1, "per_page": 20, "total_pages": 2 }
}
```

### 6.2 Định nghĩa trường

| Trường                                   | Cột DB               | Kiểu   | Cho null | Mô tả                                     |
| ---------------------------------------- | -------------------- | ------ | -------- | ----------------------------------------- |
| `data[].rating`, `content`, `created_at` | Cùng tên             | -      | Không    | `content` có thể rỗng                     |
| `data[].buyer_name`                      | `mst_user.full_name` | string | Không    | Chỉ giữ chữ đầu và chữ cuối, che ở server |
| `data[].variant_name`                    | `t_order_item`       | string | Không    | Phân loại lúc mua                         |

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                                          | `field` / `message_key`      | Frontend xử lý               |
| ------ | ------------------- | ------------------------------------------------ | ---------------------------- | ---------------------------- |
| 400    | `BAD_REQUEST`       | `id` không phải số nguyên từ 1 tới 2.147.483.647 | -                            | Thông báo lỗi chung          |
| 404    | `NOT_FOUND`         | Không tồn tại, hoặc ngoài phạm vi ở mục 9        | -                            | Thông báo, tải lại danh sách |
| 422    | `VALIDATION_FAILED` | Query sai quy tắc 4.4 hoặc có tham số lạ         | Tên tham số / `validation.*` | Hiện khung lỗi tải           |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

Không áp dụng.

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò | Phạm vi dữ liệu                           |
| ------- | ----------------------------------------- |
| Khách   | Đánh giá của sản phẩm người mua thấy được |

## 10. Xử lý

### 10.1 Các bước

Không áp dụng.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng                       | Thao tác      | Điều kiện    |
| -------------------------- | ------------- | ------------ |
| `t_review`, `t_order_item` | SELECT, COUNT | `product_id` |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Chưa có test case riêng.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
