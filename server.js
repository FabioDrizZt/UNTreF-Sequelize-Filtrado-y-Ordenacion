const express = require('express');
const app = express();
const productRoutes = require('./src/routes/products');
const productCategoryRoutes = require('./src/routes/productCategories');
process.loadEnvFile();
const port = process.env.PORT || 3000;

const sequelize = require('./src/config/connection');

// Para peticiones POST, PUT que contengan datos en el body
app.use(express.json());

let dbOK = false;
app.use(async (req, res, next) => {
  try {
    if (!dbOK) {
      await sequelize.authenticate();
      dbOK = true;
    }
    next()
  } catch (error) {
    console.error('Database connection error:', error);
    res.status(500).send({ error: 'Database connection error', description: error.message });
  }
})

app.use('/products', productRoutes)
app.use('/products-categories', productCategoryRoutes)

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});