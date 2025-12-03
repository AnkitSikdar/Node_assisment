const express=require('express')
const router=express.Router();

const adminController=require('../Controller/adminController')
const upload=require('../helper/productImageUpload')

router.get('/', adminController.dashboard);
router.get('/products', adminController.list);
router.get('/products/add', adminController.addForm);
router.post('/products/add', upload.single('image'), adminController.create);
router.get('/products/edit/:id', adminController.editForm);
router.post('/products/edit/:id', upload.single('image'), adminController.update);
router.post('/products/delete/:id', adminController.remove);

module.exports=router 