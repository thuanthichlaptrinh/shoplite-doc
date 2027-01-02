# Danh sách màn hình

**Mở [screen-list.csv](screen-list.csv)** bằng Excel, Google Sheets, hoặc xem ngay trên GitHub. Mọi thay đổi về màn hình sửa trong file đó.

Xem ảnh các màn đã làm ở [kết quả hiện tại](04-current-result.md).

## Các cột

| Cột       | Ý nghĩa                                                                  |
| --------- | ------------------------------------------------------------------------ |
| Mã        | `AD` quản trị, `SE` người bán, `BU` người mua                            |
| Milestone | Nhiều số nghĩa là màn được bổ sung dần                                   |
| Kế hoạch  | `Trong kế hoạch`, hoặc `Đề xuất` khi còn chờ quyết định                  |
| Giao diện | `Đã làm`, kể cả khi còn dùng dữ liệu mẫu, `Một phần`, hoặc `Chưa`        |
| API       | Các API màn này gọi, xem [danh mục API](../specifications/api/README.md) |
| Spec, Ảnh | Đường dẫn file tính từ gốc repo. Trống là chưa có                        |

**Viết spec mới:** chép [mẫu](../templates/screen-spec.md) vào `specifications/screen/<app>/`, đặt tên `<mã>-<tên-ngắn>.md`, rồi ghi đường dẫn vào cột Spec.
