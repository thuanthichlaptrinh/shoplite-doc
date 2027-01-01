# Đặc tả

Ba loại tài liệu chính, mỗi loại trả lời một câu hỏi:

```mermaid
flowchart LR
    R["business-rules<br/>luật là gì"] --> S["screen<br/>frontend: người dùng thấy và bấm gì"]
    R --> A["api<br/>backend: nhận gì, trả gì, xử lý ra sao"]
    S -- "mục 9: API sử dụng" --> A
    S --> T["testing/test-case"]
    A --> T
```

| Loại                     | Thư mục                                 | Danh mục                                                  | Mẫu                                        |
| ------------------------ | --------------------------------------- | --------------------------------------------------------- | ------------------------------------------ |
| Quy tắc nghiệp vụ        | [`business-rules/`](#quy-tắc-nghiệp-vụ) | Bảng bên dưới                                             | -                                          |
| Spec màn hình (frontend) | `screen/<app>/`                         | [Danh sách màn hình](../project-overview/screen-list.csv) | [screen-spec](../templates/screen-spec.md) |
| Spec API (backend)       | `api/<khu vực>/`                        | [Danh mục API](api/api-list.csv)                          | [api-spec](../templates/api-spec.md)       |
| Phân quyền               | `permission-list.csv`                   | [Danh sách quyền](permission-list.csv)                    | -                                          |

**Đọc mẫu đã điền:** [AD-01 Quản lý danh mục](screen/admin/AD-01-category-list.md), rồi theo link sang [AD-01-API-04 Sửa danh mục](api/admin/AD-01-API-04-update-category.md).

## Thứ tự viết cho một tính năng

1. Chốt quy tắc trong `business-rules/`
2. Viết spec màn hình, liệt kê API cần ở mục 9
3. Viết spec từng API
4. Viết test case
5. Mới code

Spec của mọi milestone đã có bản nháp để nhìn được toàn cảnh. **Trước khi làm mỗi milestone, đọc lại spec của nó**, chốt các câu ở mục "Chưa chốt", rồi đổi trạng thái từ `Nháp` sang `Đã chốt`.

## Quy tắc nghiệp vụ

| File                                             | Mã quy tắc             | Milestone     |
| ------------------------------------------------ | ---------------------- | ------------- |
| [01-catalog](business-rules/01-catalog.md)       | `CAT`, `PRD`           | M1, M3        |
| [02-identity](business-rules/02-identity.md)     | `AUTH`, `USER`, `ROLE` | M2            |
| [03-shop](business-rules/03-shop.md)             | `SHOP`                 | M3            |
| [04-ordering](business-rules/04-ordering.md)     | `CART`, `ORD`          | M4            |
| [05-payment](business-rules/05-payment.md)       | `PAY`                  | M5            |
| [06-engagement](business-rules/06-engagement.md) | `REV`, `VOU`, `NOTI`   | M6, phác thảo |
| [07-flash-sale](business-rules/07-flash-sale.md) | `FS`                   | M7, phác thảo |

Quy ước chung cho mọi API (envelope, lỗi, phân trang, `lock_version`) nằm ở [`docs/api-conventions.md`](https://github.com/thuanthichlaptrinh/shoplite-api/blob/main/docs/api-conventions.md) của `shoplite-api`. Tiền luôn là số nguyên, đơn vị đồng.
