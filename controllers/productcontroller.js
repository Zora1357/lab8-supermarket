const Product = require('../models/db');
const fs = require('fs');
const path = require('path');

exports.getDashboard = async (req, res) => {
    const products = await Product.getAll();
    res.render('index', { products });
};

exports.getAddPage = (req, res) => {
    res.render('form', { product: null });
};

exports.createProduct = async (req, res) => {
    const { name, category, price, stock } = req.body;
    const image = req.file ? req.file.filename : null;
    await Product.create({ name, category, price, stock, image });
    res.redirect('/');
};

exports.getEditPage = async (req, res) => {
    const product = await Product.getById(req.params.id);
    res.render('form', { product });
};

exports.updateProduct = async (req, res) => {
    const { name, category, price, stock } = req.body;
    const oldProduct = await Product.getById(req.params.id);
    let image = oldProduct.image;

    if (req.file) {
        
        if (image) {
            const oldPath = path.join(__dirname, '../public/uploads/', image);
            if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }
        image = req.file.filename;
    }

    await Product.update(req.params.id, { name, category, price, stock, image });
    res.redirect('/');
};

exports.deleteProduct = async (req, res) => {
    const product = await Product.getById(req.params.id);
    if (product && product.image) {
        const imagePath = path.join(__dirname, '../public/uploads/', product.image);
        if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    }
    await Product.delete(req.params.id);
    res.redirect('/');
};