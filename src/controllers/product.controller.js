import ProductModel from "../models/product.model.js";

export default class ProductController {
  getProducts = (req, res) => {
    const productModel = new ProductModel();
    const products = productModel.fetchProducts();
    res.json(products);
  };
}
