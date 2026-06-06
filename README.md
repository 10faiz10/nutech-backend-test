# PT Nutech Integrasi Backend

Backend REST API yang dibangun menggunakan Node.js, Express.js, dan MySQL untuk memenuhi kebutuhan layanan transaksi digital seperti registrasi pengguna, autentikasi JWT, manajemen profil, top up saldo, transaksi layanan, dan riwayat transaksi.

## Features

* User Registration
* User Login dengan JWT Authentication
* Get Profile
* Update Profile
* Upload Profile Image (JPG, JPEG, PNG)
* Get Banner
* Get Services
* Get Balance
* Top Up Balance
* Transaction Payment
* Transaction History
* Pagination pada Transaction History
* Password Hashing menggunakan bcryptjs
* Authentication menggunakan JSON Web Token (JWT)

---

## Tech Stack

* Node.js
* Express.js
* MySQL
* mysql2/promise
* JWT (jsonwebtoken)
* bcryptjs
* multer
* dotenv
* cors

---

## Project Structure

```text
test-backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   ├── profileController.js
│   ├── informationController.js
│   └── transactionController.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── uploadMiddleware.js
│
├── routes/
│   ├── authRoutes.js
│   ├── profileRoutes.js
│   ├── informationRoutes.js
│   └── transactionRoutes.js
│
├── uploads/
│
├── ddl/
│   └── database.sql
│
├── .env
├── package.json
├── app.js
└── README.md
```

---

## Installation

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Environment Variables

Buat file `.env`

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=nutech_integrasi

JWT_SECRET=your_secret_key_here
JWT_EXPIRY=12h

PORT=3000
NODE_ENV=development

MAX_FILE_SIZE=5000000
UPLOAD_PATH=./uploads
```

### 3. Import Database

Jalankan file SQL yang terdapat pada folder:

```text
ddl/database.sql
```

atau melalui command:

```bash
mysql -u root -p < ddl/database.sql
```

### 4. Menjalankan Aplikasi

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

Jika berhasil akan muncul:

```bash
Server is running on port 3000
```

---

## Authentication

Aplikasi menggunakan JWT (JSON Web Token).

### Login

Endpoint:

```http
POST /login
```

Request Body:

```json
{
  "email": "ahmad@test.com",
  "password": "password123"
}
```

Response:

```json
{
  "status": 0,
  "message": "Login Sukses",
  "data": {
    "token": "JWT_TOKEN"
  }
}
```

### Authorization Header

Untuk endpoint yang membutuhkan autentikasi:

```http
Authorization: Bearer JWT_TOKEN
```

---

## API Endpoints

### Authentication

| Method | Endpoint      | Access |
| ------ | ------------- | ------ |
| POST   | /registration | Public |
| POST   | /login        | Public |

### Profile

| Method | Endpoint        | Access  |
| ------ | --------------- | ------- |
| GET    | /profile        | Private |
| PUT    | /profile/update | Private |
| PUT    | /profile/image  | Private |

### Information

| Method | Endpoint  | Access  |
| ------ | --------- | ------- |
| GET    | /banner   | Public  |
| GET    | /services | Private |

### Transaction

| Method | Endpoint             | Access  |
| ------ | -------------------- | ------- |
| GET    | /balance             | Private |
| POST   | /topup               | Private |
| POST   | /transaction         | Private |
| GET    | /transaction/history | Private |

---

## Available Services

| Service Code | Service Name   |
| ------------ | -------------- |
| PULSA        | Pulsa          |
| DATA         | Paket Data     |
| LISTRIK      | Token Listrik  |
| INTERNET     | Paket Internet |

---

## Response Format

Semua endpoint menggunakan format response berikut:

```json
{
  "status": 0,
  "message": "Sukses",
  "data": {}
}
```

### Status Reference

| Status | Description             |
| ------ | ----------------------- |
| 0      | Success                 |
| 102    | Validation Error        |
| 103    | Authentication Failed   |
| 108    | Invalid / Expired Token |
| 404    | Not Found               |
| 500    | Internal Server Error   |

---

## Security

* Password disimpan menggunakan bcrypt hash
* JWT Authentication
* Prepared Statement pada seluruh query database
* Validasi format email
* Validasi upload file gambar
* Protected Routes menggunakan middleware authentication

---

## Notes

* Menggunakan raw query MySQL (tanpa ORM)
* Menggunakan CommonJS (`require` dan `module.exports`)
* Mendukung upload profile image (JPG, JPEG, PNG)
* Transaction History mendukung pagination menggunakan parameter:

```http
GET /transaction/history?offset=0&limit=5
```

---

## Author

Ahmad Faiz Lubis

---

## License

ISC
