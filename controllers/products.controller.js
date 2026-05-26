import Product from "../models/product.model.js";

export const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res
      .status(201)
      .json({ message: "Product created successfully", data: product });
  } catch (error) {
    console.error("Error from createProduct: ", error.message);
    res.status(500).json({
      message: "Server error",
    });
  }
};

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({});

    res.status(200).json({ data: products });
  } catch (error) {
    console.error("Error from getProducts: ", error.message);
    res.status(500).json({
      message: "Server error",
    });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const deletedProduct = await Product.findByIdAndDelete(productId);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product successfully deleted" });
  } catch (error) {
    console.error("Error in deleteProduct: ", error.message);
    res.status(500).json({ message: "Server Error" });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const updatedProduct = req.body;

    const productToUpdate = await Product.findByIdAndUpdate(
      productId,
      updatedProduct,
    );

    if (!productToUpdate) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product successfully updated" });
  } catch (error) {
    console.error("Error in updateProduct: ", error.message);
    res.status(500).json({ message: "Server Error" });
  }
};
