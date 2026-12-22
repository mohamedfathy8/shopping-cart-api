const mongoose = require("mongoose");
const axios = require("axios");
const dotenv = require("dotenv");

dotenv.config();

const app = require("../../app");
const Product = require("../../src/models/Product");

let server;
let baseURL;

// @desc    Connect to test DB and start Express server on a random port before tests
// @route   N/A (Jest Setup)
// @access  Internal
beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI_TEST);

  server = app.listen(0);
  const { port } = server.address();
  baseURL = `http://localhost:${port}`;
});

// @desc    Clean up Product collection after each test
// @route   N/A (Jest Teardown)
// @access  Internal
afterEach(async () => {
  await Product.deleteMany({});
});

// @desc    Drop test database safely and close DB/server connections after all tests
// @route   N/A (Jest Teardown)
// @access  Internal
afterAll(async () => {
  if (mongoose.connection.name.includes('test')) {
    await mongoose.connection.dropDatabase();
  }
  await mongoose.connection.close();

  await new Promise((resolve) => server.close(resolve));
});

describe('POST /api/products', () => {
  // @desc    Test creating a new product via API
  // @route   POST /api/products
  // @access  Private/Admin
  it('should create a new product successfully', async () => {
    const newProduct = {
      name: 'Test Laptop',
      price: 1200,
      description: 'A powerful laptop for testing',
      category: new mongoose.Types.ObjectId().toString()
    };

    try {
      const response = await axios.post(`${baseURL}/api/products`, newProduct, {
        // لو الراوت محمي، ابعت التوكن هنا:
        // headers: { Authorization: `Bearer ${adminToken}` },
      });

      expect(response.status).toBe(201);
      expect(response.data).toBeDefined();
    } catch (error) {
      console.log('STATUS:', error.response?.status);
      console.log('DATA:', error.response?.data);
      console.log('HEADERS:', error.response?.headers);
      throw error;
    }
  });
});
