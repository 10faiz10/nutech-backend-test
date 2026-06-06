CREATE DATABASE IF NOT EXISTS nutech_integrasi;
USE nutech_integrasi;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  password VARCHAR(255) NOT NULL,
  profile_image VARCHAR(255),
  balance BIGINT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS banners (
  id INT AUTO_INCREMENT PRIMARY KEY,
  banner_name VARCHAR(255) NOT NULL,
  banner_image VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  service_code VARCHAR(50) NOT NULL UNIQUE,
  service_name VARCHAR(255) NOT NULL,
  service_icon VARCHAR(255),
  service_tariff BIGINT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_service_code (service_code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  invoice_number VARCHAR(255) NOT NULL UNIQUE,
  service_code VARCHAR(50),
  transaction_type ENUM('TOPUP', 'PAYMENT') NOT NULL,
  description VARCHAR(255),
  total_amount BIGINT NOT NULL,
  created_on TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id), 
  REFERENCES users(id),
  ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_created_on (created_on)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO banners (banner_name, banner_image, description) VALUES
('Banner 1', 'https://placeholder.com/banner1.jpg', 'Banner pertama'),
('Banner 2', 'https://placeholder.com/banner2.jpg', 'Banner kedua'),
('Banner 3', 'https://placeholder.com/banner3.jpg', 'Banner ketiga');

INSERT INTO services (service_code, service_name, service_icon, service_tariff) VALUES
('PULSA', 'Pulsa', 'https://placeholder.com/pulsa.png', 50000),
('DATA', 'Paket Data', 'https://placeholder.com/data.png', 75000),
('LISTRIK', 'Token Listrik', 'https://placeholder.com/listrik.png', 100000),
('INTERNET', 'Paket Internet', 'https://placeholder.com/internet.png', 150000);
