const express = require('express');
const app = express();
const orderController = require('./src/controllers/orderController.js');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.post(
  '/api/order/webhook',
  express.raw({ type: 'application/json' }),
  orderController.webHoockCheckOut
);
app.use(express.json());
const ApiError = require('./utils/ApiError')
const globalError = require('./src/middleware/GlobalErrorMiddleware.js');
const path = require('path');

app.use(express.static(path.join('uploads')));

app.use('/api/products' , require('./src/routes/productRoutes'))
app.use('/api/category' , require('./src/routes/categoryRoutes'))
app.use('/api/auth' , require('./src/routes/userRoutes'))
app.use('/api/cart', require('./src/routes/cartRoutes.js'))
app.use('/api/reviews', require('./src/routes/reviewRoutes.js'))
app.use('/api/order', require('./src/routes/orderRoutes.js'))

app.get('/', (req, res) => {
  res.send('API is running...');
});

app.use((req, res, next) => {
  next(new ApiError(`Cannot find this route: ${req.originalUrl}`, 404));
});

app.use(globalError)


module.exports = app;