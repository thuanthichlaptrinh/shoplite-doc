# Catalog: danh mục và sản phẩm

Module `catalog`. Màn hình AD-01, AD-02, SE-03, SE-04, BU-01, BU-04.

## Danh mục (M1, đã có)

| Mã     | Quy tắc                                                                                   |
| ------ | ----------------------------------------------------------------------------------------- |
| CAT-01 | `name` bắt buộc, tối đa 100 ký tự                                                         |
| CAT-02 | `slug` chỉ gồm chữ thường không dấu, số, gạch ngang; duy nhất trong các danh mục chưa xóa |
| CAT-03 | Danh mục có thể có một danh mục cha đang tồn tại                                          |
| CAT-04 | Không được nằm dưới chính nó hoặc con cháu của nó                                         |
| CAT-05 | Không xóa được khi còn danh mục con                                                       |

## Sản phẩm, bản đơn giản (M1, đã có)

Chưa có shop và biến thể: admin quản lý, giá và tồn kho nằm ngay ở sản phẩm.

| Mã     | Quy tắc                                                                                               |
| ------ | ----------------------------------------------------------------------------------------------------- |
| PRD-01 | `name` bắt buộc, tối đa 200 ký tự; `slug` theo cùng luật CAT-02, duy nhất trong các sản phẩm chưa xóa |
| PRD-02 | Thuộc đúng một danh mục đang tồn tại                                                                  |
| PRD-03 | Giá là số nguyên từ 1, đơn vị đồng. Giá 0, âm, lẻ đều bị từ chối                                      |
| PRD-04 | Tồn kho là số nguyên từ 0 trở lên                                                                     |
| PRD-05 | Không xóa được danh mục khi còn sản phẩm chưa xóa                                                     |

## Sản phẩm đầy đủ (M3)

| Mã     | Quy tắc                                                                                                          |
| ------ | ---------------------------------------------------------------------------------------------------------------- |
| PRD-10 | Sản phẩm thuộc một shop. Chỉ chủ shop được thêm, sửa, xóa                                                        |
| PRD-11 | Có từ 1 tới 50 biến thể. Giá và tồn kho nằm ở biến thể                                                           |
| PRD-12 | Sản phẩm không có lựa chọn vẫn có một biến thể mặc định                                                          |
| PRD-13 | `sku` duy nhất trong một shop                                                                                    |
| PRD-14 | Trạng thái `DRAFT` hoặc `PUBLISHED`. Người mua chỉ thấy `PUBLISHED` của shop đang hoạt động và không bị admin ẩn |
| PRD-15 | Muốn `PUBLISHED` phải có ít nhất 1 ảnh và 1 biến thể                                                             |
| PRD-16 | Tối đa 9 ảnh, mỗi ảnh tối đa 5 MB, loại JPEG, PNG, WebP. Kiểm tra nội dung file, không tin phần đuôi             |
| PRD-17 | Biến thể đã có trong đơn thì chỉ ẩn, không xóa                                                                   |
| PRD-18 | Người mua lọc theo từ khóa, danh mục (gồm cả danh mục con), khoảng giá; sắp xếp theo mới nhất hoặc giá           |
| PRD-19 | Giá hiện ở danh sách là giá thấp nhất trong các biến thể đang bán                                                |

**Chuyển dữ liệu từ M1:** migration gán sản phẩm cũ cho một shop mẫu, tạo biến thể mặc định từ giá và tồn kho, rồi mới bỏ hai cột đó khỏi bảng sản phẩm. Các API ghi ở `/admin/products` bị gỡ.
