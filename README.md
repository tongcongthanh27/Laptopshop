<h1 align="center">💻 Laptop Shop - Hệ thống E-Commerce hoàn chỉnh</h1>

<p align="center">
  <img src="https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=java&logoColor=white" alt="Java" />
  <img src="https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white" alt="Spring Boot" />
  <img src="https://img.shields.io/badge/MySQL-00000F?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
</p>

## 📖 1. Giới thiệu dự án (Project Overview)

**Laptop Shop** là một ứng dụng web thương mại điện tử (E-Commerce) full-stack chuyên cung cấp các sản phẩm Laptop và phụ kiện máy tính. Hệ thống bao gồm 2 phân hệ chính:
- **Client (Người dùng):** Trải nghiệm mua sắm mượt mà từ việc xem sản phẩm, thêm vào giỏ hàng đến đặt hàng và theo dõi đơn hàng.
- **Admin (Quản trị viên):** Cung cấp các công cụ quản lý toàn diện bao gồm quản lý sản phẩm, danh mục, đơn hàng và người dùng.

Dự án này được xây dựng nhằm mục đích thực hành và áp dụng các mô hình phát triển phần mềm hiện đại, thiết kế RESTful API, bảo mật với JWT và quản lý State trong React.

---

## ⚙️ 2. Công nghệ sử dụng (Tech Stack)

Hệ thống được phát triển dựa trên các công nghệ hiện đại và phổ biến nhất hiện nay:

### 🔙 Backend
- **Core:** Java 17, Spring Boot 3.x
- **Database & ORM:** MySQL, Spring Data JPA / Hibernate
- **Security:** Spring Security, JWT (JSON Web Tokens)
- **Công cụ hỗ trợ:** Maven, Lombok

### 🎨 Frontend
- **Core:** React 18, Vite (giúp build và HMR cực kỳ nhanh chóng)
- **Routing & Networking:** React Router DOM, Axios
- **Styling:** CSS thuần / React Icons

---

## 🏗️ 3. Kiến trúc hệ thống (Architecture)

Dự án áp dụng kiến trúc **Client - Server** tách biệt hoàn toàn (Decoupled Architecture):
- **Backend (Spring Boot):** Đóng vai trò là RESTful API Server, nhận request từ client, xử lý business logic, tương tác với Database và trả về dữ liệu dưới dạng JSON. Backend được thiết kế theo mô hình 3 lớp (Controller -> Service -> Repository).
- **Frontend (ReactJS):** Đóng vai trò là Single Page Application (SPA), gọi API để render giao diện động. Quản lý global state (thông tin user đăng nhập, giỏ hàng) thông qua React Context API.

---

## 🌟 4. Chức năng chính (Key Features)

### 👤 Phân hệ Người dùng (Customer)
- **Danh mục sản phẩm:** Xem danh sách laptop, lọc theo danh mục, xem chi tiết cấu hình và nhiều hình ảnh của sản phẩm.
- **Giỏ hàng (Shopping Cart):** Thêm, sửa số lượng, xóa sản phẩm khỏi giỏ hàng.
- **Thanh toán & Đặt hàng:** Chức năng checkout mượt mà.
- **Quản lý đơn hàng:** Theo dõi lịch sử đặt hàng và trạng thái đơn hàng (Pending, Shipped, v.v.).

### 🛡️ Phân hệ Quản trị viên (Admin)
- **Quản lý Sản phẩm & Danh mục:** CRUD (Thêm, Đọc, Sửa, Xóa) thông tin sản phẩm và upload hình ảnh lên server.
- **Quản lý Đơn hàng:** Xem danh sách tất cả đơn hàng, thay đổi trạng thái đơn hàng (Duyệt, Giao hàng, Hủy bỏ).
- **Quản lý Người dùng:** Xem danh sách và phân quyền người dùng trong hệ thống.

---

## 🔒 5. Xác thực & Bảo mật (Authentication)

Dự án sử dụng cơ chế bảo mật stateless với **JWT (JSON Web Token)**:
- Khi người dùng đăng nhập thành công, Server sẽ tạo và trả về một chuỗi JWT.
- Frontend sẽ lưu trữ Token này và đính kèm vào `Authorization Header (Bearer Token)` trong mọi API request yêu cầu quyền truy cập.
- **Phân quyền (Authorization):** `Spring Security` được cấu hình để chặn hoặc cho phép truy cập tới các endpoint dựa trên Role của user (`ROLE_USER` hoặc `ROLE_ADMIN`).

---

## 🗄️ 6. Cấu trúc Database (Database Schema)

Cơ sở dữ liệu được thiết kế chuẩn hóa để đảm bảo tính toàn vẹn dữ liệu:
- **`users` & `roles`:** Lưu trữ thông tin tài khoản và quyền hạn.
- **`categories`:** Lưu trữ danh mục sản phẩm (VD: Laptop Gaming, Laptop Văn phòng).
- **`products` & `product_images`:** Lưu trữ thông tin cấu hình sản phẩm và đường dẫn ảnh.
- **`cart_items`:** Lưu trữ giỏ hàng hiện tại của user.
- **`orders` & `order_items`:** Lưu trữ hóa đơn và chi tiết các sản phẩm trong hóa đơn.

---

## 🚀 7. Hướng dẫn cài đặt & Chạy Local (Installation)

### Yêu cầu hệ thống (Prerequisites)
- [JDK 17+](https://adoptium.net/)
- [Node.js (v18+)](https://nodejs.org/)
- [MySQL Server](https://dev.mysql.com/downloads/installer/)

### 🛠 Bước 1: Setup Cơ sở dữ liệu
1. Mở MySQL Workbench / DBeaver và tạo database:
   ```sql
   CREATE DATABASE laptop_shop;
   ```
2. Mở file `src/main/resources/application.properties` và cấu hình tài khoản MySQL của bạn:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/laptop_shop
   spring.datasource.username=root
   spring.datasource.password=mat_khau_cua_ban
   spring.jpa.hibernate.ddl-auto=update
   ```

### ☕ Bước 2: Chạy Backend (Spring Boot)
Mở terminal tại thư mục gốc của dự án và chạy lệnh:
```bash
# Đối với Windows
.\mvnw spring-boot:run

# Đối với Mac/Linux
./mvnw spring-boot:run
```
*(Backend API sẽ chạy tại: `http://localhost:8080`)*

### ⚛️ Bước 3: Chạy Frontend (ReactJS)
Mở một terminal mới, trỏ vào thư mục `frontend`:
```bash
cd frontend
npm install
npm run dev
```
*(Giao diện web sẽ chạy tại: `http://localhost:5173`)*

---

## 🌐 8. Tài liệu API (API Endpoints Overview)

Dưới đây là toàn bộ các REST API được cung cấp bởi Backend:

### 🔐 Xác thực (Authentication) - `/api/auth`
| HTTP Method | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/register` | Đăng ký tài khoản mới |
| **POST** | `/login` | Đăng nhập và nhận JWT Token |
| **POST** | `/logout` | Đăng xuất |

### 📦 Sản phẩm (Products) - `/api/products`
| HTTP Method | Endpoint | Description | Auth Required | Role |
| :--- | :--- | :--- | :---: | :---: |
| **GET** | `/` | Lấy danh sách sản phẩm | ❌ | Bất kỳ |
| **GET** | `/{id}` | Lấy thông tin chi tiết 1 sản phẩm | ❌ | Bất kỳ |
| **GET** | `/search` | Tìm kiếm sản phẩm theo tên | ❌ | Bất kỳ |
| **GET** | `/filter` | Lọc sản phẩm theo tiêu chí | ❌ | Bất kỳ |
| **POST** | `/` | Thêm sản phẩm mới | ✅ | ADMIN |
| **PUT** | `/{id}` | Cập nhật thông tin sản phẩm | ✅ | ADMIN |
| **DELETE** | `/{id}` | Xóa sản phẩm | ✅ | ADMIN |
| **GET** | `/{id}/images` | Lấy danh sách ảnh của sản phẩm | ❌ | Bất kỳ |
| **POST** | `/{id}/images` | Upload ảnh cho sản phẩm | ✅ | ADMIN |
| **DELETE** | `/images/{imageId}` | Xóa ảnh của sản phẩm | ✅ | ADMIN |

### 📁 Danh mục (Categories) - `/api/categories`
| HTTP Method | Endpoint | Description | Auth Required | Role |
| :--- | :--- | :--- | :---: | :---: |
| **GET** | `/` | Lấy danh sách danh mục | ❌ | Bất kỳ |
| **POST** | `/` | Thêm danh mục mới | ✅ | ADMIN |
| **PUT** | `/{id}` | Cập nhật danh mục | ✅ | ADMIN |
| **DELETE** | `/{id}` | Xóa danh mục | ✅ | ADMIN |

### 🛒 Giỏ hàng (Cart) - `/api/cart`
| HTTP Method | Endpoint | Description | Auth Required | Role |
| :--- | :--- | :--- | :---: | :---: |
| **GET** | `/` | Xem giỏ hàng của user hiện tại | ✅ | USER |
| **POST** | `/add` | Thêm sản phẩm vào giỏ hàng | ✅ | USER |
| **PUT** | `/update/{id}` | Cập nhật số lượng sản phẩm trong giỏ | ✅ | USER |
| **DELETE** | `/remove/{id}`| Xóa sản phẩm khỏi giỏ hàng | ✅ | USER |

### 🧾 Đơn hàng (Orders) - `/api/orders`
| HTTP Method | Endpoint | Description | Auth Required | Role |
| :--- | :--- | :--- | :---: | :---: |
| **POST** | `/` | Đặt hàng từ giỏ hàng | ✅ | USER |
| **GET** | `/` | Lấy danh sách đơn hàng | ✅ | USER / ADMIN |
| **GET** | `/{id}` | Xem chi tiết đơn hàng | ✅ | USER / ADMIN |
| **PUT** | `/{id}/status`| Cập nhật trạng thái đơn hàng | ✅ | ADMIN |
| **DELETE** | `/{id}` | Xóa đơn hàng | ✅ | ADMIN |

### 👥 Người dùng (Users) - `/api/users`
| HTTP Method | Endpoint | Description | Auth Required | Role |
| :--- | :--- | :--- | :---: | :---: |
| **GET** | `/` | Lấy danh sách tất cả người dùng | ✅ | ADMIN |
| **PUT** | `/{id}/role` | Phân quyền người dùng (User/Admin) | ✅ | ADMIN |
| **PUT** | `/{id}/lock` | Khóa/Mở khóa tài khoản | ✅ | ADMIN |
| **DELETE** | `/{id}` | Xóa người dùng | ✅ | ADMIN |

---
