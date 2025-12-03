const Product = require('../model/Product');
const productValidation = require('../helper/productValidation');
const fs = require('fs');
const slugify = require('slugify');

class AdminController {
  async dashboard(req, res) {
    const count = await Product.countDocuments({ isDeleted: false });
    res.render('admin/dashboard', { count });
  }

  async list(req, res) {
    const products = await Product.find({ isDeleted: false });
    res.render('admin/list', { products });
  }

  addForm(req, res) {
    res.render('admin/add');
  }

  async create(req, res) {
    const { error } = productValidation.validate(req.body);
    if (error) {
      req.flash('error', error.message);
      return res.redirect('/admin/products/add');
    }
    const image = req.file ? req.file.filename : null;
    const product = new Product({...req.body,
      slug: slugify(req.body.name, { lower: true }),
      image,
    });
    await product.save();
    req.flash('success', 'Product added successfully');
    res.redirect('/admin/products');
  }

  async editForm(req, res) {
    const product = await Product.findById(req.params.id);
    res.render('admin/edit', { product });
  }

async update(req, res) {
  const { error } = productValidation.validate(req.body);
  if (error) {
    req.flash('error', error.message);
    return res.redirect(`/admin/products/edit/${req.params.id}`);
  }

  const product = await Product.findById(req.params.id);

  if (req.file) {
    const oldImagePath = './uploads/' + product.image;
    if (fs.existsSync(oldImagePath)) {
      fs.unlinkSync(oldImagePath);
    }
    product.image = req.file.filename;
  }

  product.name = req.body.name;
  product.slug = slugify(req.body.name, { lower: true });
  product.category = req.body.category;
  product.description = req.body.description;
  await product.save();

  req.flash('success', 'Product updated');
  res.redirect('/admin/products');
}

async remove(req, res) {
  const product = await Product.findById(req.params.id);
  const imagePath = './uploads/' + product.image;
  if (product.image && fs.existsSync(imagePath)) {
    fs.unlinkSync(imagePath);
  }
  product.isDeleted = true;
  await product.save();
  req.flash('success', 'Product deleted');
  res.redirect('/admin/products');
}
}

module.exports = new AdminController();