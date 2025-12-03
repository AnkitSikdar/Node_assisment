const Product = require('../model/Product');

class CustomerController {
   async home(req, res) {
    const { keyword } = req.query;
    const query = {
      isDeleted: false,
      $or: [
        { name: { $regex: keyword || '', $options: 'i' } },
        { description: { $regex: keyword || '', $options: 'i' } },
      ],
    };
    const products = await Product.find(query);
    res.render('customer/home', { products });
  }

  async details(req, res) {
    const slug = req.params.slug;
    const product = await Product.findOne({ slug, isDeleted: false });
    res.render('customer/detail', { product });
  }
}

module.exports = new CustomerController();
