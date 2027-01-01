# 3. Danh mục

- **Màn hình:** [AD-01](../../document-hub/specifications/screen/admin/AD-01-category-list.md)
- **API:** [danh mục API](../../document-hub/specifications/api/README.md)

## 3.1 Xem, tìm, chuyển trang (M1)

| Tên                           | Ưu tiên | Điều kiện          | Các bước                                                | Kết quả mong đợi                                                       | Nguồn        | Kết quả | Bug | Ghi chú |
| ----------------------------- | ------- | ------------------ | ------------------------------------------------------- | ---------------------------------------------------------------------- | ------------ | ------- | --- | ------- |
| **TC-CAT-002 · Tìm theo tên** | B       | Có dữ liệu seed    | 1. Mở Danh mục<br>2. Tìm "ĐIỆN"<br>3. Xóa từ khóa       | Bước 2: Chỉ còn Điện tử, Điện thoại, tổng 2<br>Bước 3: Hiện lại tất cả | AD-01-API-01 |         |     |         |
| **TC-CAT-003 · Chuyển trang** | B       | Có hơn 20 danh mục | 1. Mở Danh mục<br>2. Sang trang 2<br>3. Tìm một từ khóa | Bước 2: Không trùng dòng nào với trang 1<br>Bước 3: Quay về trang 1    | AD-01-API-01 |         |     |         |

## 3.2 Thêm danh mục (M1)

| Tên                               | Ưu tiên | Điều kiện              | Các bước                                                                                          | Kết quả mong đợi                                                                                                    | Nguồn          | Kết quả | Bug | Ghi chú         |
| --------------------------------- | ------- | ---------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | -------------- | ------- | --- | --------------- |
| **TC-CAT-001 · Thêm danh mục**    | A       | Chưa có slug `may-anh` | 1. Mở app admin → Danh mục → Thêm danh mục<br>2. Nhập Tên = Máy ảnh<br>3. Lưu<br>4. Tìm "máy ảnh" | Bước 2: Slug tự thành `may-anh`<br>Bước 3: Báo “Đã thêm danh mục”, hộp thoại đóng<br>Bước 4: Thấy danh mục vừa thêm | CAT-01, CAT-02 |         |     |                 |
| **TC-CAT-004 · Thêm trùng slug**  | A       | Đã có `dien-thoai`     | 1. Thêm danh mục<br>2. Nhập Tên = Điện thoại → Lưu                                                | Bước 2: Ô Slug báo “Giá trị đã được dùng”, hộp thoại vẫn mở, không thêm dòng nào                                    | CAT-02         |         |     | Có feature test |
| **TC-CAT-009 · Nhập sai nhiều ô** | B       |                        | 1. Thêm danh mục<br>2. Tên = khoảng trắng, Slug = Sai Slug → Lưu                                  | Bước 2: Tên báo “Không được để trống”, Slug báo sai định dạng, không gửi API                                        | CAT-01, CAT-02 |         |     |                 |

## 3.3 Sửa, chuyển danh mục cha (M1)

| Tên                                                 | Ưu tiên | Điều kiện                       | Các bước                                                                          | Kết quả mong đợi                                                                          | Nguồn        | Kết quả | Bug | Ghi chú                             |
| --------------------------------------------------- | ------- | ------------------------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ------------ | ------- | --- | ----------------------------------- |
| **TC-CAT-005 · Sửa tên không đổi slug**             | B       | Có danh mục Laptop              | 1. Laptop → Sửa<br>2. Đổi Tên = Máy tính xách tay<br>3. Lưu                       | Bước 2: Slug vẫn là `laptop`<br>Bước 3: Báo “Đã lưu danh mục”                             | AD-01 I11    |         |     |                                     |
| **TC-CAT-006 · Chuyển danh mục vào con của nó**     | A       | Điện thoại là con của Điện tử   | 1. Điện tử → Sửa<br>2. Chọn Danh mục cha = Điện thoại → Lưu                       | Bước 2: Ô Danh mục cha báo “Không thể đặt danh mục vào chính nó hoặc danh mục con của nó” | CAT-04       |         |     | Có unit test                        |
| **TC-CAT-007 · Hai người cùng sửa một danh mục**    | A       | Mở app ở hai trình duyệt X và Y | 1. X và Y cùng mở Sửa của Laptop<br>2. X đổi tên → Lưu<br>3. Y đổi tên khác → Lưu | Bước 2: Lưu được<br>Bước 3: Báo “Dữ liệu đã bị người khác thay đổi…”, tên vẫn là của X    | AD-01-API-04 |         |     | Có feature test                     |
| **TC-CAT-008 · Chuyển A vào B và B vào A cùng lúc** | A       | A, B là hai danh mục gốc        | 1. Gửi hai request sửa cùng lúc: A có cha B, B có cha A                           | Bước 1: Một thành công, một 422 `category_cycle`                                          | CAT-04       |         |     | Có feature test; không làm tay được |

## 3.4 Xóa danh mục (M1)

| Tên                                         | Ưu tiên | Điều kiện                    | Các bước                                                             | Kết quả mong đợi                                                              | Nguồn  | Kết quả | Bug | Ghi chú         |
| ------------------------------------------- | ------- | ---------------------------- | -------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ------ | ------- | --- | --------------- |
| **TC-CAT-010 · Xóa danh mục còn con**       | A       | Điện tử còn danh mục con     | 1. Điện tử → Xóa → xác nhận                                          | Bước 1: Báo “Hãy chuyển hoặc xóa các danh mục con trước”, danh mục còn nguyên | CAT-05 |         |     | Có feature test |
| **TC-CAT-011 · Xóa rồi thêm lại cùng slug** | B       | Laptop không có danh mục con | 1. Laptop → Xóa → xác nhận<br>2. Thêm danh mục có slug `laptop`      | Bước 1: Báo “Đã xóa danh mục”<br>Bước 2: Thêm được                            | CAT-02 |         |     | Có feature test |
| **TC-PRD-003 · Xóa danh mục còn sản phẩm**  | B       | Danh mục còn 1 sản phẩm      | 1. Xóa danh mục → xác nhận<br>2. Xóa sản phẩm<br>3. Xóa lại danh mục | Bước 1: Báo “Hãy chuyển hoặc xóa các sản phẩm trước”<br>Bước 3: Xóa được      | PRD-05 |         |     | Có feature test |
