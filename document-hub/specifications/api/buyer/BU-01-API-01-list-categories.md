# BU-01-API-01: Cây danh mục

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung     |
| ---------- | ------------ |
| API ID     | BU-01-API-01 |
| Khu vực    | buyer        |
| Trạng thái | Nháp         |

## 2. Lịch sử chỉnh sửa

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | 2027-01-01 | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                                                                                                                                                                                                                          |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Màn hình dùng       | [BU-01](../../screen/buyer/BU-01-home.md), [BU-13](../../screen/buyer/BU-13-search.md), [SE-04](../../screen/seller/SE-04-product-form.md), [AD-02](../../screen/admin/AD-02-product-list.md), [SE-03](../../screen/seller/SE-03-product-list.md) |
| Module / bảng chính | `catalog` / `mst_category`                                                                                                                                                                                                                        |
| Loại                | Đọc                                                                                                                                                                                                                                               |
| Idempotency         | Không áp dụng                                                                                                                                                                                                                                     |
| Chống ghi đè        | Không áp dụng                                                                                                                                                                                                                                     |

### 3.2 Mô tả

Trả toàn bộ cây danh mục trong một lần gọi, không phân trang. Chỉ có các trường người mua cần.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/buyer/categories
```

### 4.2 Header

Theo quy ước chung.

### 4.3 Path parameter

Không áp dụng.

### 4.4 Query parameter

Không áp dụng.

## 5. Request body

Không áp dụng.

## 6. Response

### 6.1 Thành công

`200`

```json
{
  "data": [
    {
      "id": 1,
      "name": "Điện tử",
      "slug": "dien-tu",
      "image_url": null,
      "children": [
        {
          "id": 2,
          "name": "Điện thoại",
          "slug": "dien-thoai",
          "image_url": null,
          "children": []
        }
      ]
    }
  ]
}
```

### 6.2 Định nghĩa trường

| Trường             | Cột DB      | Kiểu    | Cho null | Mô tả                                                                      |
| ------------------ | ----------- | ------- | -------- | -------------------------------------------------------------------------- |
| `data[]`           | -           | array   | Không    | Các danh mục gốc, sắp theo `name`, bằng nhau thì theo `id`                 |
| `data[].id`        | `id`        | integer | Không    |                                                                            |
| `data[].name`      | `name`      | string  | Không    |                                                                            |
| `data[].slug`      | `slug`      | string  | Không    |                                                                            |
| `data[].image_url` | Chưa có cột | string  | Có       | M1 luôn `null`. Xem mục 14                                                 |
| `data[].children`  | `parent_id` | array   | Không    | Cùng cấu trúc và thứ tự, không giới hạn số cấp. Không có con thì mảng rỗng |

### 6.3 Mã lỗi

| Status | `code`              | Khi nào                       | `field` / `message_key`                  | Frontend xử lý     |
| ------ | ------------------- | ----------------------------- | ---------------------------------------- | ------------------ |
| 422    | `VALIDATION_FAILED` | Gửi tham số bất kỳ trên query | Tên tham số / `validation.unknown_field` | Hiện khung lỗi tải |

## 7. Validation

Không nhận tham số nào.

## 8. Quy tắc nghiệp vụ

Không áp dụng.

### 8.1 Chuyển trạng thái

Không áp dụng.

## 9. Phân quyền

| Vai trò | Phạm vi dữ liệu       |
| ------- | --------------------- |
| Khách   | Mọi danh mục chưa xóa |

## 10. Xử lý

### 10.1 Các bước

Lấy cả bảng bằng một câu truy vấn rồi ghép cây trong bộ nhớ. Không truy vấn theo từng cấp.

### 10.2 Transaction và khóa

Không dùng.

### 10.3 Bảng đọc và ghi

| Bảng           | Thao tác | Điều kiện            |
| -------------- | -------- | -------------------- |
| `mst_category` | SELECT   | `deleted_at IS NULL` |

### 10.4 Việc làm sau commit

Không áp dụng.

### 10.5 Idempotency

Không áp dụng.

## 11. Lịch sử và log

Không áp dụng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

Không áp dụng.

## 13. Ghi chú test

Chưa có test case. Cần thử: danh mục ba cấp; không trả `lock_version`; danh mục đã xóa không xuất hiện.

## 14. Liên quan và chưa chốt

| #   | Câu hỏi                                                                    | Giả định đang dùng                                                                                                 |
| --- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 1   | `mst_category` chưa có cột ảnh, trong khi BU-01 hiện ảnh cho từng danh mục | M1 trả `null`, frontend dùng ảnh có sẵn theo `slug`. Muốn admin tự đổi ảnh thì thêm cột ở M3, cùng lúc làm tải ảnh |
| 2   | Có ẩn danh mục chưa có sản phẩm không?                                     | Không ẩn                                                                                                           |
