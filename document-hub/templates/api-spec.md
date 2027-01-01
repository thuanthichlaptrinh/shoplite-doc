> Mẫu đặc tả API. Dòng bắt đầu bằng `>` là hướng dẫn, xóa khi viết thật. Giữ nguyên số mục; mục không dùng thì ghi `Không áp dụng`.
>
> Không chép lại điều giống mọi API (envelope, status chung, phân trang, header): chúng nằm ở [`docs/api-conventions.md`](https://github.com/thuanthichlaptrinh/shoplite-api/blob/main/docs/api-conventions.md) của `shoplite-api`. Phép thử cho mỗi dòng: bỏ đi thì người viết code có làm sai không? Không thì bỏ.

# <API-ID>: <Tên API>

## 1. Thông tin tài liệu

| Hạng mục   | Nội dung                                |
| ---------- | --------------------------------------- |
| API ID     | AD-00-API-00                            |
| Khu vực    | admin / seller / buyer / auth / webhook |
| Trạng thái | Nháp / Đã chốt / Đã làm                 |

## 2. Lịch sử chỉnh sửa

> Chỉ ghi khi đổi hợp đồng: request, response, mã lỗi, quyền, hành vi.

| Version | Ngày       | Nội dung     |
| ------- | ---------- | ------------ |
| v0.1    | YYYY-MM-DD | Bản đầu tiên |

## 3. Tổng quan

### 3.1 Thông tin API

| Hạng mục            | Nội dung                                              |
| ------------------- | ----------------------------------------------------- |
| Màn hình dùng       | Link screen spec                                      |
| Module / bảng chính |                                                       |
| Loại                | Đọc / Ghi / Đổi trạng thái                            |
| Idempotency         | Không áp dụng / `Idempotency-Key` (mục 10.5)          |
| Chống ghi đè        | Không áp dụng / `lock_version` / điều kiện trạng thái |

### 3.2 Mô tả

> Một tới ba câu: làm gì, ghi vào đâu, trả về gì.

## 4. Endpoint

### 4.1 Endpoint

```http
GET /api/v1/...
```

### 4.2 Header

> Chỉ ghi phần khác quy ước chung, không có thì ghi `Theo quy ước chung`.

### 4.3 Path parameter

| Tên | Kiểu | Mô tả |
| --- | ---- | ----- |

### 4.4 Query parameter

> Danh sách phải ghi sort mặc định, tiêu chí phụ khi bằng nhau, và các cột được sort.

| Tên | Kiểu | Bắt buộc | Mặc định | Quy tắc |
| --- | ---- | -------- | -------- | ------- |

## 5. Request body

### 5.1 Ví dụ

### 5.2 Định nghĩa trường

| Trường | Cột DB | Kiểu | Bắt buộc | Cho null | Quy tắc |
| ------ | ------ | ---- | -------- | -------- | ------- |

### 5.3 Enum

| Trường | Giá trị | Ý nghĩa |
| ------ | ------- | ------- |

### 5.4 Upload file

> Định dạng gửi, dung lượng, loại file, nơi lưu.

## 6. Response

### 6.1 Thành công

> Ghi status và ví dụ.

### 6.2 Định nghĩa trường

| Trường | Cột DB | Kiểu | Cho null | Mô tả |
| ------ | ------ | ---- | -------- | ----- |

### 6.3 Mã lỗi

> Mọi lỗi API này trả về, trừ 401, 403, 500 chung.

| Status | `code` | Khi nào | `field` / `message_key` | Frontend xử lý |
| ------ | ------ | ------- | ----------------------- | -------------- |

## 7. Validation

> Theo thứ tự chạy. Quy tắc từng trường đã ghi ở 5.2 thì không lặp.

| Bước | Kiểm tra | Lỗi trả về |
| ---- | -------- | ---------- |

## 8. Quy tắc nghiệp vụ

> Dẫn mã quy tắc trong `business-rules/`, không chép lại nội dung.

| Mã  | Áp dụng thế nào ở API này |
| --- | ------------------------- |

### 8.1 Chuyển trạng thái

| Trạng thái hiện tại | Hành động | Trạng thái mới |
| ------------------- | --------- | -------------- |

## 9. Phân quyền

> Vai trò nào được gọi, và chỉ thấy dữ liệu nào. Dữ liệu ngoài phạm vi trả 404.

| Vai trò | Phạm vi dữ liệu |
| ------- | --------------- |

## 10. Xử lý

### 10.1 Các bước

> Chỉ ghi khi thứ tự có ý nghĩa.

### 10.2 Transaction và khóa

### 10.3 Bảng đọc và ghi

| Bảng | Thao tác | Điều kiện |
| ---- | -------- | --------- |

### 10.4 Việc làm sau commit

### 10.5 Idempotency

> Phạm vi của key, gửi lại cùng nội dung, khác nội dung, đang xử lý.

## 11. Lịch sử và log

> Ghi vào bảng lịch sử nào, log gì riêng.

## 12. Tác vụ nền, thông báo, hệ thống ngoài

## 13. Ghi chú test

> Trường hợp riêng của nghiệp vụ, dẫn mã test case.

## 14. Liên quan và chưa chốt
