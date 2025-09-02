-- Script untuk setup database dan user baru di Laragon
-- Jalankan script ini setelah MySQL Laragon berjalan dengan baik

-- Buat database baru
CREATE DATABASE IF NOT EXISTS projectpp_laragon;

-- Buat user baru untuk phpMyAdmin dengan username dan password
CREATE USER IF NOT EXISTS 'phpmyadmin'@'localhost' IDENTIFIED BY 'admin123';

-- Berikan semua privileges ke user baru untuk database projectpp_laragon
GRANT ALL PRIVILEGES ON projectpp_laragon.* TO 'phpmyadmin'@'localhost';

-- Berikan privileges untuk akses phpMyAdmin
GRANT ALL PRIVILEGES ON *.* TO 'phpmyadmin'@'localhost' WITH GRANT OPTION;

-- Refresh privileges
FLUSH PRIVILEGES;

-- Tampilkan user yang sudah dibuat
SELECT User, Host FROM mysql.user WHERE User = 'phpmyadmin';
