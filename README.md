# ShopLite Doc

Tài liệu chung của ShopLite: một sàn thương mại điện tử thu gọn lấy cảm hứng từ Shopee, làm để học NestJS.

## Các repo

| Repo                                                                 | Vai trò                                                   | Bắt đầu từ                                                                                         |
| -------------------------------------------------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `shoplite-doc`                                                       | Tài liệu chung: nghiệp vụ, milestone, task, test case     | Bạn đang ở đây                                                                                     |
| [`shoplite-api`](https://github.com/thuanthichlaptrinh/shoplite-api) | Backend NestJS, kèm quy ước kỹ thuật và thiết kế database | [Cách chạy](https://github.com/thuanthichlaptrinh/shoplite-api#chạy)                               |
| [`shoplite-ui`](https://github.com/thuanthichlaptrinh/shoplite-ui)   | Frontend React + Ant Design                               | [Cách chạy](https://github.com/thuanthichlaptrinh/shoplite-ui#chạy), cần chạy `shoplite-api` trước |
| [`shoplite-rag`](https://github.com/thuanthichlaptrinh/shoplite-rag) | Phần RAG, chưa chốt phạm vi                               | [README](https://github.com/thuanthichlaptrinh/shoplite-rag#readme)                                |

## Đọc theo thứ tự

| #   | Tài liệu                                                              | Có gì                                          |
| --- | --------------------------------------------------------------------- | ---------------------------------------------- |
| 1   | [Tổng quan](document-hub/project-overview/01-overview.md)             | Làm gì, cho ai, phạm vi, **các điểm cần chốt** |
| 2   | [Luồng nghiệp vụ](document-hub/project-overview/02-business-flow.md)  | Mua hàng, vòng đời đơn, thanh toán             |
| 3   | [Danh sách màn hình](document-hub/project-overview/03-screen-list.md) | 22 màn của 3 app                               |
| 4   | [Milestone](milestone/roadmap.md)                                     | 7 giai đoạn, học gì, khi nào xong              |
| 5   | [Danh sách task](task-db/tasks.md)                                    | Việc cụ thể và trạng thái                      |

## Tra cứu

| Cần gì                                      | Ở đâu                                                                                                            |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Cách nối quy tắc, spec màn hình và spec API | [Hướng dẫn đặc tả](document-hub/specifications/README.md)                                                        |
| Quy tắc nghiệp vụ                           | `document-hub/specifications/business-rules/`                                                                    |
| Spec màn hình (frontend)                    | [Danh sách màn hình](document-hub/project-overview/03-screen-list.md)                                            |
| Spec API (backend)                          | [Danh mục API](document-hub/specifications/api/README.md)                                                        |
| Test case và tiến độ test                   | [testing/test-case](testing/test-case/README.md)                                                                 |
| Bug                                         | [testing/bug-list](testing/bug-list/bug-list.md)                                                                 |
| Công nghệ                                   | [tech-stack.md](document-hub/tech-stack/tech-stack.md)                                                           |
| Mẫu để viết tài liệu mới                    | `document-hub/templates/`                                                                                        |
| Kiến trúc backend                           | [module-conventions.md](https://github.com/thuanthichlaptrinh/shoplite-api/blob/main/docs/module-conventions.md) |
| Quy ước API                                 | [api-conventions.md](https://github.com/thuanthichlaptrinh/shoplite-api/blob/main/docs/api-conventions.md)       |
| Thiết kế bảng                               | [database.md](https://github.com/thuanthichlaptrinh/shoplite-api/blob/main/docs/database.md)                     |
| Quy tắc code frontend                       | [structure-rule.md](https://github.com/thuanthichlaptrinh/shoplite-ui/blob/main/docs/structure-rule.md)          |

## Mỗi thông tin chỉ ghi ở một nơi

| Thông tin             | Nơi ghi                                                                                                             |
| --------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Quy tắc nghiệp vụ     | `business-rules/`. Nơi khác chỉ dẫn mã, ví dụ `ORD-04`                                                              |
| Danh sách API         | `specifications/api/README.md`                                                                                      |
| Trạng thái công việc  | `task-db/tasks.md`                                                                                                  |
| Kết quả test          | File trong `testing/test-case/`                                                                                     |
| Tên cột, kiểu dữ liệu | [`prisma/schema/`](https://github.com/thuanthichlaptrinh/shoplite-api/tree/main/prisma/schema) trong `shoplite-api` |

Code và đặc tả khác nhau thì dừng lại, chốt bên nào đúng rồi sửa bên kia.
