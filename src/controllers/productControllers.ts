import { Request, Response, NextFunction } from "express";
import Product from "../models/Product";
import { error } from "console";
import fs from 'fs';


// @desc    Get all products category
// @route   GET /api/products
// @access  Public
export const getProducts = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const skip = (page -1) * limit;

        const query: any = {isActive: true}

        // Filter by category if provided
        if (req.query.category) {
            query.category = req.query.category
        }

        const products = await Product.find(query)
        .populate('category', 'name description')
        .sort({createdAt: -1})
        .skip(skip)
        .limit(limit)

        const total = await Product.countDocuments(query)

        res.status(200).json({
            success: true,
            count: products.length,
            total,
            page,
            pages: Math.ceil(total/limit),
            data: products
        })
    } catch (error) {
        next(error)
    }
} 

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
export const getProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const product = await Product.findById(req.params.id).populate('category', 'name description');

        if (!product) {
            return res.status(404).json({
                success: false,
                error: 'Product not found'
            })
        }

        res.status(200).json({
            success: true,
            data: product
        })
    } catch(error) {
        next(error)
    }
}

// @desc    Create new product
// @route   POST /api/products
// @access  Public
export const createProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // Add image path if file was uploaded
        if (req.file) {
            req.body.image = req.file.path
        }

        const product = await Product.create(req.body)
        await product.populate('category', 'name description')

        res.status(201).json({
            success: true,
            data: product
        })
    } catch(error) {
        // If error occurs and file was uploaded, delete the file
        if (req.file) {
            fs.unlink(req.file.path, (err) => {
                if (err) console.error('Error deleting uploaded file:', err)
            })
        }
    }
}

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Public
export const updateProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    let product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found',
      });
    }

    // Handle image update
    if (req.file) {
      // Delete old image if exists
      if (product.image && fs.existsSync(product.image)) {
        fs.unlinkSync(product.image);
      }
      req.body.image = req.file.path;
    }

    product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('category', 'name description');

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }

}
// @desc    Delete product
  // @route   DELETE /api/products/:id
  // @access  Public
export const deleteProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const product = await Product.findById(req.params.id)

        if (!product) {
            return res.status(404).json({
                success: false,
                error: 'Product not found'
            })
        }

        // Delete associated image file
        if (product.image && fs.existsSync(product.image)) {
            fs.unlinkSync(product.image)
        }

        await Product.findByIdAndDelete(req.params.id)

        res.status(200).json({
            success: true,
            data: {}
        })
    } catch (error) {
        next(error)
    }
}