# Tổng quan dự án

## Mục tiêu

1. **Học NestJS** qua một luồng mua hàng hoàn chỉnh, không phải các ví dụ rời rạc.
2. Luyện những bài toán khó của thương mại điện tử: tồn kho khi nhiều người mua cùng lúc, trạng thái đơn, thanh toán, phân quyền dữ liệu.

Không nhằm làm một sàn bán hàng thật. Dùng tên, logo và dữ liệu mẫu riêng, không dùng tài sản thương hiệu của Shopee.

## Người dùng

| Vai trò              | Làm gì                                                                       | App      |
| -------------------- | ---------------------------------------------------------------------------- | -------- |
| Khách                | Xem và tìm sản phẩm                                                          | `buyer`  |
| Người mua (`BUYER`)  | Giỏ hàng, đặt hàng, theo dõi đơn, đánh giá                                   | `buyer`  |
| Người bán (`SELLER`) | Quản lý shop, sản phẩm, xử lý đơn                                            | `seller` |
| Nhân viên quản trị   | Việc làm được tùy quyền của role: danh mục, shop, sản phẩm, người dùng, role | `admin`  |

Một tài khoản có thể có nhiều vai trò. Người mua mở shop thì có thêm vai trò `SELLER`.

## Hệ thống

```mermaid
flowchart LR
    buyer["apps/buyer"] --> api
    seller["apps/seller"] --> api
    admin["apps/admin"] --> api
    api["shoplite-api<br/>NestJS"] --> pg[("PostgreSQL")]
    api --> redis[("Redis<br/>cache, queue")]
    api --> files["Kho ảnh"]
    api <--> pay["Cổng thanh toán<br/>sandbox"]
    api --> mail["Email"]
```

Đây là hệ thống khi hoàn chỉnh. Hiện có giao diện của cả ba app, API danh mục, sản phẩm, đăng nhập, phân quyền và PostgreSQL; xem [kết quả hiện tại](04-current-result.md). Các phần khác thêm dần theo [milestone](../../milestone/roadmap.md).

| Module API | Phụ trách                         | Đặc tả                                                      |
| ---------- | --------------------------------- | ----------------------------------------------------------- |
| `catalog`  | Danh mục, sản phẩm, biến thể, ảnh | [Catalog](../specifications/business-rules/01-catalog.md)   |
| `identity` | Tài khoản, đăng nhập, vai trò     | [Identity](../specifications/business-rules/02-identity.md) |
| `shop`     | Shop của người bán                | [Shop](../specifications/business-rules/03-shop.md)         |
| `ordering` | Giỏ hàng, đặt hàng, đơn hàng      | [Ordering](../specifications/business-rules/04-ordering.md) |
| `payment`  | Thanh toán, webhook               | [Payment](../specifications/business-rules/05-payment.md)   |

## Phạm vi

**MVP, hết M4:** người bán đăng sản phẩm, người mua tìm và đặt hàng trả tiền khi nhận, hai bên theo dõi đơn tới lúc giao xong.

**Sau MVP, M5–M7:** thanh toán online, email, đánh giá, voucher, thông báo, flash sale, deploy.

**Không làm:** kết nối đơn vị vận chuyển, hoàn tiền tự động, rút tiền cho người bán, quảng cáo, livestream, app di động, dịch nội dung do người bán nhập, gợi ý sản phẩm bằng AI. Repo [`shoplite-rag`](https://github.com/thuanthichlaptrinh/shoplite-rag) chưa có phạm vi, xem lại sau MVP.

## Điểm cần chốt

Tài liệu đang viết theo cột "Đang chọn". Đổi ý thì sửa dòng này và quy tắc tương ứng **trước khi** làm tới milestone đó.

| #   | Câu hỏi                           | Đang chọn                                | Cần chốt trước | Ảnh hưởng |
| --- | --------------------------------- | ---------------------------------------- | -------------- | --------- |
| Q1  | Mở shop có cần admin duyệt không? | Không, mở là bán được; admin có thể khóa | M3             | `SHOP-01` |
| Q2  | Phí vận chuyển tính thế nào?      | Miễn phí trong MVP                       | M4             | `ORD-06`  |
| Q3  | Ai xác nhận đã nhận hàng?         | Người mua                                | M4             | `ORD-10`  |
| Q4  | Có sổ địa chỉ không?              | Không, nhập địa chỉ mỗi lần đặt          | M4             | `ORD-07`  |
| Q5  | VNPay hay MoMo?                   | VNPay                                    | M5             | `PAY-01`  |
| Q6  | Giữ đơn chờ thanh toán bao lâu?   | 15 phút                                  | M5             | `PAY-06`  |
