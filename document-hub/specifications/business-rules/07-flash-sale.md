# Flash sale (M7)

> Phác thảo. Viết kỹ khi sắp làm.

| Mã    | Quy tắc                                                                     |
| ----- | --------------------------------------------------------------------------- |
| FS-01 | Có giờ bắt đầu, giờ kết thúc, giá riêng và số lượng riêng cho từng biến thể |
| FS-02 | Mỗi người mua tối đa 1 món mỗi biến thể trong một đợt                       |
| FS-03 | Không bán quá số lượng của đợt                                              |
| FS-04 | Theo giờ của server, không theo giờ máy người dùng                          |
| FS-05 | Giới hạn số request để hệ thống không sập khi mở bán                        |

Đo trước khi tối ưu: load test bản dùng thẳng PostgreSQL, có số liệu rồi mới quyết định có đưa Redis vào không.
