const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const multer = require('multer');
const path = require('path');

// ตั้งค่า Multer
const storage = multer.diskStorage({
    destination: './public/uploads/',
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage });

router.get('/', productController.getDashboard);
router.get('/add', productController.getAddPage);
router.post('/add', upload.single('image'), productController.createProduct);
router.get('/edit/:id', productController.getEditPage);
router.post('/edit/:id', upload.single('image'), productController.updateProduct);
router.get('/delete/:id', productController.deleteProduct);

module.exports = router;