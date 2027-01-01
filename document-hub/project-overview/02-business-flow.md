# Luồng nghiệp vụ

Hình dung tổng thể. Quy tắc chính xác nằm ở [đặc tả](../specifications/README.md).

## 1. Từ đăng bán tới nhận hàng

```mermaid
flowchart TD
    A["Admin tạo danh mục"] --> B["Người bán mở shop"]
    B --> C["Người bán đăng sản phẩm<br/>biến thể, giá, tồn kho, ảnh"]
    C --> D["Người mua tìm và xem sản phẩm"]
    D --> E["Thêm vào giỏ"]
    E --> F["Đặt hàng<br/>trừ kho, tách đơn theo shop"]
    F -->|COD| G["Shop xác nhận"]
    F -->|Online| H["Thanh toán"]
    H -->|thành công| G
    H -->|quá hạn| X["Hủy, trả hàng về kho"]
    G --> I["Shop giao hàng"]
    I --> J["Người mua nhận hàng"]
    J --> K["Đánh giá"]
```

## 2. Đặt hàng

Ví dụ giỏ có hàng của 2 shop. Mọi bước ghi nằm trong **một transaction**: một món hết hàng thì không đơn nào được tạo.

```mermaid
sequenceDiagram
    actor M as Người mua
    participant UI as apps/buyer
    participant API as ordering
    participant DB as PostgreSQL
    M->>UI: Bấm Đặt hàng
    UI->>API: POST /buyer/checkouts kèm Idempotency-Key
    API->>DB: Mở transaction
    API->>DB: Đọc giá hiện tại, tính tổng
    alt Tổng khác số người mua đã thấy
        API-->>UI: 409 PRICE_CHANGED
    else Tổng khớp
        API->>DB: Trừ kho từng biến thể nếu còn đủ
        alt Có món không đủ
            API->>DB: Rollback
            API-->>UI: 409 OUT_OF_STOCK
        else Đủ hàng
            API->>DB: Tạo 1 Checkout, 2 Order, xóa món khỏi giỏ
            API->>DB: Commit
            API-->>UI: 201
        end
    end
```

## 3. Vòng đời đơn hàng

```mermaid
stateDiagram-v2
    [*] --> PENDING_CONFIRMATION : đặt COD
    [*] --> PENDING_PAYMENT : đặt online
    PENDING_PAYMENT --> PENDING_CONFIRMATION : đã thanh toán
    PENDING_PAYMENT --> CANCELLED : quá hạn hoặc người mua hủy
    PENDING_CONFIRMATION --> PROCESSING : shop xác nhận
    PENDING_CONFIRMATION --> CANCELLED : người mua hoặc shop hủy
    PROCESSING --> SHIPPING : shop giao hàng
    SHIPPING --> DELIVERED : người mua nhận hàng
    DELIVERED --> [*]
    CANCELLED --> [*]
```

| Trạng thái             | Người mua thấy     | Người mua làm được | Shop làm được |
| ---------------------- | ------------------ | ------------------ | ------------- |
| `PENDING_PAYMENT`      | Chờ thanh toán     | Thanh toán, hủy    |               |
| `PENDING_CONFIRMATION` | Chờ xác nhận       | Hủy                | Xác nhận, hủy |
| `PROCESSING`           | Đang chuẩn bị hàng |                    | Giao hàng     |
| `SHIPPING`             | Đang giao          | Xác nhận đã nhận   |               |
| `DELIVERED`            | Đã giao            | Đánh giá (M6)      |               |
| `CANCELLED`            | Đã hủy             |                    |               |

## 4. Thanh toán online (M5)

```mermaid
sequenceDiagram
    actor M as Người mua
    participant API as payment
    participant G as Cổng thanh toán
    M->>API: Tạo thanh toán cho checkout
    API-->>M: URL của cổng
    M->>G: Trả tiền
    G->>API: Webhook, có thể gửi nhiều lần
    API->>API: Kiểm tra chữ ký, số tiền, đã xử lý chưa
    API->>API: Chuyển các đơn sang chờ xác nhận
    API-->>G: Đã nhận
    G-->>M: Quay về trang kết quả
    M->>API: Hỏi trạng thái
```

Trang kết quả **không** được tự kết luận đã trả tiền từ URL quay về. Chỉ webhook đã kiểm tra chữ ký mới đổi trạng thái.
