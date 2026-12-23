const express = require ('express');
const router = express.Router()
const { createProductValidator , getProductValidator , updateProductValidator , deleteProductValidator } = require('../../utils/validations/ProductValidations')
const { GetProducts , CreateProduct , GetProductById , UpdateProductById , DeleteProductById , GetProductsByCategory} = require('../controllers/productController')
const {UploadSingleImage , resizeImage} = require('../middleware/uploadImageMiddleware')

router.get('/:categoryId/products',GetProductsByCategory);
router.get('/' , GetProducts)
router.post('/', UploadSingleImage('images' ) , resizeImage('products' , 'images'), createProductValidator , CreateProduct)
router.get('/:id' , getProductValidator , GetProductById)
router.put('/:id' , updateProductValidator , UpdateProductById)
router.delete('/:id' , deleteProductValidator , DeleteProductById)

module.exports = router; 

