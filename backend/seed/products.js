// const Product = require('../models/Product');
// const mongoose = require('mongoose');
// const dotenv = require('dotenv');

// dotenv.config();
// mongoose.connect(process.env.MONGO_URI);

// const products = [
//   { name: "T-shirt", description: "Casual tee", price: 20, image: "url1", category: "Men", sizes: ["S","M","L"] },
//   { name: "Jeans", description: "Denim pants", price: 50, image: "url2", category: "Men", sizes: ["M","L","XL"] },
//   { name: "Dress", description: "Summer dress", price: 40, image: "url3", category: "Women", sizes: ["S","M","L"] },
//   { name: "Jacket", description: "Winter jacket", price: 80, image: "url4", category: "Men", sizes: ["M","L","XL"] },
//   { name: "Hoodie", description: "Comfortable hoodie", price: 35, image: "url5", category: "Kids", sizes: ["S","M","L"] },
//   // Add 15 more products...
// ];

// const seedProducts = async () => {
//   await Product.deleteMany();
//   await Product.insertMany(products);
//   console.log("Products seeded");
//   process.exit();
// };

// seedProducts();

// backend/seed/products.js

import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "../models/productModel.js";
// import Product from "../models/productModel.js";

dotenv.config();

const products = [
  {
    name: "Classic Black T-Shirt",
    description: "Soft cotton black t-shirt with premium print.",
    price: 1990,
    category: "T-Shirts",
    brand: "UrbanWear",
    countInStock: 25,
    image: "/images/black-tshirt.jpg",
  },
  {
    name: "White Cotton T-Shirt",
    description: "Comfortable white t-shirt for everyday use.",
    price: 1890,
    category: "T-Shirts",
    brand: "UrbanWear",
    countInStock: 20,
    image: "/images/white-tshirt.jpg",
  },
  {
    name: "Blue Denim Jacket",
    description: "Premium denim jacket with modern fit.",
    price: 7990,
    category: "Jackets",
    brand: "DenimCo",
    countInStock: 15,
    image: "/images/denim-jacket.jpg",
  },
  {
    name: "Grey Hoodie",
    description: "Warm fleece hoodie with adjustable strings.",
    price: 4990,
    category: "Hoodies",
    brand: "CozyWear",
    countInStock: 18,
    image: "/images/grey-hoodie.jpg",
  },
  {
    name: "Black Hoodie",
    description: "Soft black hoodie with front pocket.",
    price: 5200,
    category: "Hoodies",
    brand: "CozyWear",
    countInStock: 20,
    image: "/images/black-hoodie.jpg",
  },
  {
    name: "Slim Fit Jeans",
    description: "Stylish slim-fit jeans for a modern look.",
    price: 6500,
    category: "Jeans",
    brand: "DenimCo",
    countInStock: 30,
    image: "/images/slim-jeans.jpg",
  },
  {
    name: "Blue Regular Fit Jeans",
    description: "Comfortable blue jeans for daily use.",
    price: 5900,
    category: "Jeans",
    brand: "DenimCo",
    countInStock: 22,
    image: "/images/regular-jeans.jpg",
  },
  {
    name: "Red Polo Shirt",
    description: "Bright red polo with high-quality fabric.",
    price: 2800,
    category: "Polos",
    brand: "UrbanWear",
    countInStock: 18,
    image: "/images/red-polo.jpg",
  },
  {
    name: "Black Polo Shirt",
    description: "Premium black polo shirt.",
    price: 2900,
    category: "Polos",
    brand: "UrbanWear",
    countInStock: 17,
    image: "/images/black-polo.jpg",
  },
  {
    name: "White Sneakers",
    description: "Comfortable sneakers with soft cushioning.",
    price: 8200,
    category: "Shoes",
    brand: "StepPro",
    countInStock: 12,
    image: "/images/white-sneakers.jpg",
  },
  {
    name: "Black Sneakers",
    description: "Durable sneakers for everyday wear.",
    price: 8500,
    category: "Shoes",
    brand: "StepPro",
    countInStock: 10,
    image: "/images/black-sneakers.jpg",
  },
  {
    name: "Sports Track Pants",
    description: "Lightweight track pants for gym and running.",
    price: 3500,
    category: "Sportswear",
    brand: "FitFlex",
    countInStock: 20,
    image: "/images/track-pants.jpg",
  },
  {
    name: "Sports Shorts",
    description: "Breathable shorts ideal for training.",
    price: 2300,
    category: "Sportswear",
    brand: "FitFlex",
    countInStock: 25,
    image: "/images/sports-shorts.jpg",
  },
  {
    name: "Black Cap",
    description: "Stylish adjustable black cap.",
    price: 1500,
    category: "Accessories",
    brand: "UrbanWear",
    countInStock: 35,
    image: "/images/black-cap.jpg",
  },
  {
    name: "Blue Cap",
    description: "Blue baseball cap with breathable fabric.",
    price: 1600,
    category: "Accessories",
    brand: "UrbanWear",
    countInStock: 30,
    image: "/images/blue-cap.jpg",
  },
  {
    name: "Leather Belt",
    description: "Genuine leather belt with metal buckle.",
    price: 2800,
    category: "Accessories",
    brand: "PrimeLeather",
    countInStock: 16,
    image: "/images/leather-belt.jpg",
  },
  {
    name: "Brown Formal Shoes",
    description: "High quality leather formal shoes.",
    price: 10500,
    category: "Shoes",
    brand: "PrimeLeather",
    countInStock: 8,
    image: "/images/formal-shoes.jpg",
  },
  {
    name: "Black Formal Shoes",
    description: "Classic black leather shoes.",
    price: 10900,
    category: "Shoes",
    brand: "PrimeLeather",
    countInStock: 10,
    image: "/images/black-formal-shoes.jpg",
  },
  {
    name: "Full Sleeve Shirt",
    description: "Cotton full-sleeve office shirt.",
    price: 4500,
    category: "Shirts",
    brand: "OfficePro",
    countInStock: 20,
    image: "/images/full-sleeve-shirt.jpg",
  },
  {
    name: "Short Sleeve Shirt",
    description: "Casual short-sleeve patterned shirt.",
    price: 3900,
    category: "Shirts",
    brand: "OfficePro",
    countInStock: 22,
    image: "/images/short-sleeve-shirt.jpg",
  },
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    await Product.deleteMany();
    console.log("Old products removed");

    await Product.insertMany(products);
    console.log("Demo products added!");

    process.exit();
  } catch (error) {
    console.error("Seeding Error:", error);
    process.exit(1);
  }
};

seedData();

