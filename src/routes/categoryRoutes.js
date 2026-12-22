const express = require('express')
const router = express.Router()
const {createCategoryValidator , getCategoryValidator , updateCategoryValidator , deleteCategoryValidator} = require('../../utils/validations/CategoryValidations')
const {CreateCategory , GetAllCategory , GetCategoryById , UpdateCategory , DeleteCategory } = require('../controllers/categoryController')
const {UploadSingleImage , resizeImage} = require('../middleware/uploadImageMiddleware')
const { protect } = require('../middleware/authMiddleware')


router.post('/' , protect , UploadSingleImage('image') , resizeImage('categories', 'image') , createCategoryValidator , CreateCategory)
router.get('/' , GetAllCategory)
router.get('/:id' , getCategoryValidator , GetCategoryById)
router.put('/:id' , protect , updateCategoryValidator , UpdateCategory)
router.delete('/:id' , protect , deleteCategoryValidator , DeleteCategory)

module.exports = router 