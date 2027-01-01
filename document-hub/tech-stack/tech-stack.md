# Tech Stack

Mục không ghi gì là đã có trong source. **(GĐ n)** là dự kiến thêm ở giai đoạn đó, tương ứng M1–M7 trong [milestone](../../milestone/roadmap.md).

## Architecture Overview

- Frontend: React
- Backend: NestJS (modular monolith, clean architecture trong từng module)
- Database: PostgreSQL
- Cache & Queue: Redis (GĐ 5)
- Deployment: Docker + Nginx + AWS (GĐ 7)

## Frontend

- Architecture: Monorepo (pnpm workspace + Turborepo), mỗi khu vực một app: `admin`, `seller`, `buyer`
- Language: TypeScript 5.9
- Framework: React 19
- Routing: React Router 8, chế độ SPA
- UI Framework: Ant Design 6, Tailwind CSS 4 chỉ dùng cho bố cục
- Icon & Font: Lucide, Roboto
- Đa ngôn ngữ: tiếng Việt và tiếng Anh, từ điển trong từng app, đổi không tải lại trang
- HTTP Client: Axios ≥ 1.17.0
- Server State: TanStack Query 5
- Client State: Zustand
- Form & Validate: antd Form
- Env Validate: Zod
- Authentication: JWT, access token giữ trong bộ nhớ, refresh token trong cookie `httpOnly` (GĐ 2)
- Realtime: Socket.IO client (GĐ 6)
- Testing: Vitest
- Lint & Format: ESLint, Prettier
- Package Manager: pnpm 12
- Build Tool: Vite 8
- Hosting/Deployment: Build ra thư mục `build/client` -> Amazon S3 -> CloudFront (GĐ 7)

## Backend

- Language: TypeScript 6 (ESM)
- Runtime: Node.js ≥ 22.22
- Framework: NestJS 12 (Express)
- Architecture: Clean Architecture, 4 lớp `domain`, `application`, `infrastructure`, `http`
- API Architecture: RESTful API
- Validate: class-validator + class-transformer
- Env Validate: Zod
- ORM: Prisma 7.10.1 (`prisma` và `@prisma/client` phải cùng phiên bản)
- API Document: Swagger (`@nestjs/swagger`)
- Authentication: JWT, access token + refresh token (GĐ 2)
- Authorization: Role và quyền. `BUYER`, `SELLER` có sẵn; role quản trị tự tạo, chọn từ danh sách quyền trong code (GĐ 2)
- File Storage: Ổ đĩa local (GĐ 3), AWS S3 khi deploy (GĐ 7)
- Queue & Jobs: BullMQ trên Redis (GĐ 5)
- Scheduler: `@nestjs/schedule` (GĐ 5)
- Cache: Redis (GĐ 5)
- Payment: VNPay hoặc MoMo, môi trường sandbox (GĐ 5)
- Realtime: NestJS WebSocket Gateway + Socket.IO (GĐ 6)
- Logging: NestJS Logger, log JSON có cấu trúc (GĐ 7)
- Monitoring: Xác nhận sau
- Testing: Vitest, Supertest
- Lint & Format: oxlint, Prettier
- Kiểm tra ranh giới module: dependency-cruiser

## Database

- Primary Database: PostgreSQL 18, chạy bằng Docker ở local, Amazon RDS khi deploy (GĐ 7)
- Cache Database: Redis, chạy bằng Docker ở local (GĐ 5), ElastiCache khi deploy (GĐ 7)
- Database Design:
  - Relational Database Design
  - Một database dùng chung, dữ liệu của người bán phân theo `shop_id` (GĐ 3), không dùng multi-tenant
  - Xóa mềm (`deleted_at`) và chống ghi đè (`lock_version`)
  - Index Optimization
  - Query Performance Optimization
- Search: PostgreSQL full-text search (GĐ 3)
- Migration Management: Prisma Migrate
- Backup & Recovery: Automated Backup của RDS (GĐ 7)

## Infrastructure / DevOps

- Containerization: Docker, Docker Compose cho API và PostgreSQL ở local. Frontend chạy bằng `pnpm dev`
- Version Control: Git + GitHub
- CI/CD: GitHub Actions (GĐ 7)
- Cloud Service: AWS (GĐ 7)
- Web Server / Reverse Proxy: Nginx, đứng trước API (GĐ 7)
- SSL: Let's Encrypt cho API, AWS Certificate Manager cho CloudFront (GĐ 7)

## Development Tools

- IDE: VS Code
- API Testing: Bruno, Swagger UI
- Database Tool: DBeaver, Prisma Studio

## Chưa dùng

Microservices, Kafka, Elasticsearch, GraphQL, Kubernetes. Dự án chưa có bài toán cần tới chúng.
