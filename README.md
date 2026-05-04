# lab8-supermarket
ติดตั้งคำสั่ง 
npm init -y
npm install express ejs mysql2 multer

สร้างฐานข้อมูล database supermarket_db เชื่อม xammp SQL + Apache

คำสั่งสำหรับสร้างตาราง
CREATE TABLE products (
  id int(11) NOT NULL AUTO_INCREMENT,
  name varchar(255) NOT NULL,
  category varchar(255) NOT NULL,
  price decimal(10,2) NOT NULL,
  stock int(11) NOT NULL,
  image varchar(255) NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

run terminal  -node app.js สำหรับรันแสดงหน้าเว็บ 

เปิด Browser ไปที่: [http://localhost:3000](http://localhost:3000) ctrl + click 
