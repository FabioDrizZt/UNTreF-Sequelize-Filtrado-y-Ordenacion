const { DataTypes } = require('sequelize'); // Import the built-in data types
const sequelize = require('../config/connection');

const ProductCategoryView = sequelize.define('ProductCategoryView', {
  ProductID: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  ProductName: {
    type: DataTypes.STRING(40),
    allowNull: false
  },
  CategoryID: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1
  },
  CategoryName: {
    type: DataTypes.STRING(15),
    allowNull: false
  },
  UnitPrice: {
    type: DataTypes.DOUBLE,
    allowNull: false
  },
  UnitsInStock: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  Discontinued: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
},
  {
    tableName: 'ProductsAndCategories',
    timestamps: false
  })

module.exports = ProductCategoryView;