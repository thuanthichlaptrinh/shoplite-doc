# Milestone

Mỗi milestone cho ra một thứ chạy được và dạy một nhóm khái niệm. **Hết M4 là có MVP.** Từ M5 có thể chọn phần mình thích.

Việc cụ thể và trạng thái nằm ở [danh sách task](../task-db/tasks.md).

```mermaid
flowchart LR
    M1["M1<br/>Nền tảng"] --> M2["M2<br/>Đăng nhập"] --> M3["M3<br/>Shop, sản phẩm"] --> M4["M4<br/>Đặt hàng, MVP"]
    M4 --> M5["M5<br/>Thanh toán"]
    M4 --> M6["M6<br/>Tương tác"]
    M5 --> M7["M7<br/>Flash sale, deploy"]
```

|     | Người dùng làm được gì                                | NestJS học được gì                                                |
| --- | ----------------------------------------------------- | ----------------------------------------------------------------- |
| M1  | Admin quản lý danh mục, sản phẩm; khách xem danh sách | Module, DI, DTO, validation, exception filter, clean architecture |
| M2  | Đăng ký, đăng nhập, phân quyền                        | Guard, custom decorator, JWT                                      |
| M3  | Mở shop, đăng bán có biến thể và ảnh, tìm kiếm        | Quan hệ dữ liệu, upload, index, gọi chéo module                   |
| M4  | Mua hàng COD từ đầu tới cuối                          | Transaction, tranh chấp dữ liệu, máy trạng thái                   |
| M5  | Trả tiền online, nhận email                           | Webhook, queue, cron, cache                                       |
| M6  | Đánh giá, voucher, thông báo                          | WebSocket, event                                                  |
| M7  | Flash sale, dùng trên mạng thật                       | Rate limit, load test, log, CI/CD                                 |

Chưa đặt ngày hoàn thành vì tùy thời gian học của bạn mỗi tuần. Làm xong M1 thì lấy tốc độ đó ước lượng cho M2–M4.

## Cách làm mỗi tính năng

1. Chốt quy tắc, viết spec màn hình, spec API và test case
2. Thiết kế bảng
3. Viết từ trong ra ngoài: `domain` → `application` → `infrastructure` → `http`
4. Viết test tự động theo [test case](../testing/test-case/README.md)
5. Làm giao diện
6. Cập nhật trạng thái task

**Một task xong khi** đúng đặc tả, `pnpm verify` đạt, và `pnpm test:feature` đạt nếu có chạm API hoặc database.

Tự viết backend trước, sau đó mới nhờ review hoặc gợi ý.

## M1: Nền tảng

**Đặc tả:** [Catalog](../document-hub/specifications/business-rules/01-catalog.md), phần M1

Khung dự án và CRUD danh mục đã có, dùng làm mẫu. Phần còn lại là **bài tự làm đầu tiên: sản phẩm**.

### Hướng dẫn

Đọc [README của `src/modules/catalog`](https://github.com/thuanthichlaptrinh/shoplite-api/blob/main/src/modules/catalog/README.md) trong `shoplite-api` theo thứ tự gợi ý ở đó, rồi làm trong cùng module:

1. Thêm model `Product` vào `prisma/schema/catalog.prisma`, chạy `pnpm db:migrate --name create_mst_product --create-only`, thêm partial unique index cho `slug`, rồi chạy `pnpm db:migrate`.
2. Viết entity `Product` và các luật trong `domain/`, kèm unit test.
3. Viết port `ProductRepository` và các Action, Query. Chưa đụng tới Prisma.
4. Viết `PrismaProductRepository` trong `infrastructure/`.
5. Viết request, resource và `AdminProductController`, nối tất cả trong `catalog.module.ts`.
6. Viết feature test.

Tự trả lời trước khi viết, rồi ghi kết quả vào PRD-03 và PRD-05:

- Giá bằng 0, giá âm, giá lẻ `1000.5` thì sao?
- Danh mục không tồn tại hoặc đã xóa thì trả lỗi gì, ở trường nào?
- Xóa danh mục đang có sản phẩm thì sao? `DeleteCategoryAction` phải sửa thế nào?

**Xong khi:** gửi dữ liệu sai thì lỗi hiện đúng ô trong form, và khách xem được danh sách sản phẩm.

## M2: Đăng nhập và phân quyền

**Đặc tả:** [Identity](../document-hub/specifications/business-rules/02-identity.md)

**Dễ sai:** lưu refresh token dạng gốc; quên đổi token khi làm mới; chỉ chặn ở giao diện mà không chặn ở API.

**Xong khi:** người mua gọi API của admin nhận 403, chưa đăng nhập nhận 401, và mọi API `/admin` đều kiểm tra đúng quyền. Tạo được role mới, gán cho nhân viên, và thu hồi quyền có hiệu lực ngay.

## M3: Shop và sản phẩm đầy đủ

**Đặc tả:** [Shop](../document-hub/specifications/business-rules/03-shop.md), [Catalog](../document-hub/specifications/business-rules/01-catalog.md) phần M3

**Dễ sai:** nhận `shop_id` từ client; chuyển giá và tồn kho sang biến thể mà làm mất dữ liệu cũ; tin đuôi file khi upload.

**Xong khi:** người bán A không sửa được sản phẩm của người bán B, kể cả khi gọi thẳng API, và có test cho việc đó.

## M4: Giỏ hàng và đặt hàng (MVP)

**Đặc tả:** [Ordering](../document-hub/specifications/business-rules/04-ordering.md)

**Bài tập:** viết bản trừ kho ngây thơ (đọc rồi ghi), gửi 50 request mua cùng lúc để tự thấy lỗi bán âm kho, sau đó mới sửa.

**Dễ sai:** trả hàng về kho hai lần; tính tiền theo giá client gửi lên; đổi trạng thái rải rác ở nhiều chỗ.

**Xong khi:** tồn kho là 1, 50 request đồng thời thì đúng 1 đơn thành công và tồn kho bằng 0. Đi được trọn luồng từ đăng bán tới nhận hàng trên giao diện.

## M5: Thanh toán và tác vụ nền

**Đặc tả:** [Payment](../document-hub/specifications/business-rules/05-payment.md)

Cổng thanh toán không gọi được vào `localhost`, nên khi thử webhook cần một tunnel công khai.

**Xong khi:** gửi cùng một webhook 2 lần thì đơn chỉ được xử lý 1 lần, và đơn quá hạn tự hủy, trả hàng về kho.

## M6: Tương tác

**Đặc tả:** [Engagement](../document-hub/specifications/business-rules/06-engagement.md)

Ba phần độc lập, có thể chỉ chọn một.

**Xong khi:** đơn đổi trạng thái thì người mua thấy thông báo mà không cần tải lại trang.

## M7: Flash sale và deploy

**Đặc tả:** [Flash sale](../document-hub/specifications/business-rules/07-flash-sale.md)

CI và deploy không cần chờ M7, có thể làm sớm ngay sau MVP. Các dịch vụ AWS có thể tốn phí, xem giá và đặt cảnh báo chi phí trước khi tạo.

**Xong khi:** load test flash sale không bán quá số lượng, và người khác mở được trang qua một địa chỉ công khai.
