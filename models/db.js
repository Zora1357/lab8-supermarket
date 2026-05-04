const mysql = require('mysql2');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'supermarket_db' // ตรวจสอบชื่อให้ตรงกับใน phpMyAdmin[cite: 3, 4]
});

const promisePool = pool.promise();

const Product = {
    // ดึงข้อมูลทั้งหมดมาโชว์ในหน้า Index
    getAll: async () => {
        const [rows] = await promisePool.query('SELECT * FROM products ORDER BY id DESC');
        return rows;
    },

    // ดึงข้อมูลตาม ID เพื่อนำไปใส่ในฟอร์มแก้ไข
    getById: async (id) => {
        const [rows] = await promisePool.query('SELECT * FROM products WHERE id = ?', [id]);
        return rows[0];
    },

    // เพิ่มสินค้าใหม่
    create: async (data) => {
        const { name, category, price, stock, image } = data;
        return await promisePool.query(
            'INSERT INTO products (name, category, price, stock, image) VALUES (?, ?, ?, ?, ?)',
            [name, category, price, stock, image]
        );
    },

    // อัปเดตข้อมูลสินค้า
    update: async (id, data) => {
        const { name, category, price, stock, image } = data;
        return await promisePool.query(
            'UPDATE products SET name=?, category=?, price=?, stock=?, image=? WHERE id=?',
            [name, category, price, stock, image, id]
        );
    },

    // ลบสินค้า
    delete: async (id) => {
        return await promisePool.query('DELETE FROM products WHERE id = ?', [id]);
    }
};

module.exports = Product;