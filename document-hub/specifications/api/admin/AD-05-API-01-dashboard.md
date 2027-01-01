# AD-05-API-01: Số liệu toàn sàn

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | AD-05-API-01 |
| Khu vực    | admin        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                       |
| ------------------- | ---------------------------------------------- |
| Màn hình dùng       | [AD-05](../../screen/admin/AD-05-dashboard.md) |
| Module / bảng chính | `ordering` / `t_order`, và các module khác     |
| Loại                | Đọc                                            |
| Idempotency         | Không áp dụng                                  |
| Chống ghi đè        | Không áp dụng                                  |

### 3.2 Mô tả

Trả mọi số liệu của màn tổng quan quản trị trong một lần gọi.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/admin/dashboard
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

| Tên    | Kiểu    | Bắt buộc | Mặc định | Quy tắc       |
| ------ | ------- | -------- | -------- | ------------- |
| `days` | integer | Không    | 7        | `7` hoặc `14` |

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{
  "data": {
    "counts": {
      "orders_to_confirm": 46,
      "orders_shipping": 128,
      "shops_active": 12,
      "shops_suspended": 2,
      "products_visible": 25,
      "products_hidden": 3,
      "categories_root": 12,
      "categories_child": 3
    },
    "new_shops": 3,
    "days": [
      { "date": "2026-12-26", "revenue": 24200000, "previous_revenue": 23100000, "orders": 73 }
    ],
    "current": { "revenue": 40381000, "orders": 18, "new_buyers": 51, "cancel_rate": 10 },
    "previous": { "revenue": 40381000, "orders": 18, "new_buyers": 51, "cancel_rate": 10 },
    "shops": [
      {
        "id": 3,
        "name": "Tiệm Nhà Mây",
        "location": "Hà Nội",
        "status": "ACTIVE",
        "orders": 18,
        "previous_orders": 15,
        "revenue": 40381000,
        "previous_revenue": 36200000
      }
    ]
  }
}
```

### 6.2 Định nghĩa trường

| Trường                               | Cột DB     | Kiểu    | Cho null | Mô tả                                                                                 |
| ------------------------------------ | ---------- | ------- | -------- | ------------------------------------------------------------------------------------- |
| `data.counts`                        | Đếm        | object  | Không    | Hiện tại, không theo `days`                                                           |
| `data.new_shops`                     | `mst_shop` | integer | Không    | Mở trong 7 ngày gần nhất                                                              |
| `data.days[]`, `current`, `previous` | `t_order`  | -       | Không    | Cùng cách tính với [SE-07-API-01](../seller/SE-07-API-01-dashboard.md), cộng mọi shop |
| `current.new_buyers`                 | `mst_user` | integer | Không    | Số tài khoản đăng ký trong kỳ                                                         |
| `data.shops[]`                       | `t_order`  | array   | Không    | Doanh số cao trước, tối đa 50                                                         |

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

| Vai trò                             | Phạm vi dữ liệu |
| ----------------------------------- | --------------- |
| Nhân viên có quyền `dashboard.view` | Toàn sàn        |

## 10. Xử lý

### 10.1 Các bước

Module `ordering` chủ trì. Nó gọi `public-api` của `shop`, `catalog`, `identity` để lấy số đếm, không đọc thẳng bảng của module khác. Các lời gọi chạy song song.

### 10.2 Transaction và khóa

Không áp dụng.

### 10.3 Bảng đọc và ghi

| Bảng                                                  | Thao tác                          | Điều kiện        |
| ----------------------------------------------------- | --------------------------------- | ---------------- |
| `t_order`                                             | SELECT gộp theo ngày và theo shop | Hai kỳ liền nhau |
| `mst_shop`, `mst_product`, `mst_category`, `mst_user` | COUNT                             | Qua `public-api` |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Từ M5 cache 60 giây theo `days`, vì mọi admin xem cùng số liệu.

## 13. Ghi chú test

Chưa có test case riêng.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                                  | Giả định đang dùng |
| --- | -------------------------------------------------------- | ------------------ |
| 1   | `new_buyers` là người mới đăng ký hay người mua lần đầu? | Người mới đăng ký  |
