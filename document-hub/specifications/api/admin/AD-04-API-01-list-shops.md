# AD-04-API-01: Danh sách shop

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-04-API-01 |
| Khu vực    | admin        |
| Trạng thái | Đã làm       |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung                 |
| ------- | ---------- | ------------------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên             |
| v1.0    | 2027-01-02 | Sửa theo code đã làm     |
| v1.1    | 2027-01-02 | `product_count` đếm thật |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                                                          |
| ------------------- | ------------------------------------------------------------------------------------------------- |
| Màn hình dùng       | [AD-04](../../screen/admin/AD-04-shop-list.md), [AD-02](../../screen/admin/AD-02-product-list.md) |
| Module / bảng chính | `shop` / `mst_shop`                                                                               |
| Loại                | Đọc                                                                                               |
| Idempotency         | Không áp dụng                                                                                     |
| Chống ghi đè        | Không áp dụng                                                                                     |

### 3.2 Mô tả

Trả các shop kèm số sản phẩm, số đơn và doanh số 30 ngày.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/admin/shops
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

| Tên        | Kiểu    | Bắt buộc | Mặc định      | Quy tắc                                                                                 |
| ---------- | ------- | -------- | ------------- | --------------------------------------------------------------------------------------- |
| `page`     | integer | Không    | 1             | Từ 1 tới 2.147.483.647                                                                  |
| `per_page` | integer | Không    | 20            | 1 tới 100                                                                               |
| `keyword`  | string  | Không    | -             | Tối đa 100; bỏ khoảng trắng hai đầu; không phân biệt hoa thường. Khớp một phần tên shop |
| `status`   | string  | Không    | -             | `ACTIVE`, `SUSPENDED`                                                                   |
| `sort`     | string  | Không    | `-created_at` | `name`, `created_at`, và thêm `-`. Bằng nhau thì theo `id`                              |

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{
  "data": [
    {
      "id": 3,
      "name": "Tiệm Nhà Mây",
      "location": "Hà Nội",
      "owner_email": "ten@example.com",
      "status": "ACTIVE",
      "product_count": 11,
      "order_count": 36,
      "revenue": 40381000,
      "created_at": "2026-05-01T03:00:00.000Z"
    }
  ],
  "meta": { "total": 25, "page": 1, "per_page": 20, "total_pages": 2 }
}
```

### 6.2 Định nghĩa trường

| Trường                                           | Cột DB            | Kiểu    | Cho null | Mô tả                                                                                     |
| ------------------------------------------------ | ----------------- | ------- | -------- | ----------------------------------------------------------------------------------------- |
| `id`, `name`, `location`, `status`, `created_at` | Cùng tên          | -       | Không    |                                                                                           |
| `owner_email`                                    | `mst_user.email`  | string  | Không    | Lấy qua `public-api` của `identity`, một lần cho cả trang                                 |
| `product_count`                                  | Đếm `mst_product` | integer | Không    | Chưa xóa, gồm cả nháp và bị ẩn.                                                           |
| `order_count`, `revenue`                         | Tính từ `t_order` | integer | Không    | 30 ngày gần nhất, không gồm đơn hủy và đơn chưa thanh toán. **M3 luôn là 0, có số từ M4** |

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                                  | `field` / `message_key`      | Frontend xử lý     |
| ------ | ------------------- | ---------------------------------------- | ---------------------------- | ------------------ |
| 422    | `VALIDATION_FAILED` | Query sai quy tắc 4.4 hoặc có tham số lạ | Tên tham số / `validation.*` | Hiện khung lỗi tải |

## 7. Validation

Theo 4.3, 4.4 và 5.2.

## 8. Quy tắc nghiệp vụ

Không áp dụng.

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò                        | Phạm vi dữ liệu |
| ------------------------------ | --------------- |
| Nhân viên có quyền `shop.view` | Toàn sàn        |

## 10. Xử lý

### 10.1 Các bước

Lấy trang shop trước, rồi lấy số liệu cho **đúng các shop của trang đó** bằng một câu `GROUP BY shop_id`. Không JOIN thẳng vào bảng đơn, vì sẽ phải tính cho mọi shop.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng                     | Thao tác                  | Điều kiện                |
| ------------------------ | ------------------------- | ------------------------ |
| `mst_shop`               | SELECT, COUNT             | Các bộ lọc               |
| `mst_product`, `t_order` | SELECT gộp theo `shop_id` | Chỉ các shop trong trang |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Có feature test trong `shop.spec.ts` của `shoplite-api`.

## 14. Liên quan và chưa chốt

Không có điểm chưa chốt.
