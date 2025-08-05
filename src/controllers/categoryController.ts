import { Request, Response, NextFunction } from "express";
import Category from "../models/Category";



// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
export const getCategories = async (req: Request, res: Response, next: NextFunction) => {
    try {
      console.log('Received POST request to create category'); // <-- Add this line

      const categories = await Category.find({ isActive: true }).sort({
        createdAt: -1,
      });

      res.status(200).json({
        success: true,
        count: categories.length,
        data: categories,
      });
    } catch (error) {
        next(error)
    }
}

// @desc    Get single category
// @route   GET /api/categories/:id
// @access  Public

export const getCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const category = await Category.findById(req.params.id)

        if (!category) {
            return res.status(404).json({
                success: false,
                error: 'Category not found'
            })
        }

        res.status(200).json({
            success: true,
            data: category
        })
    } catch (error) {
        next(error)
    }
}

// @desc    Create new category
// @route   POST /api/categories
// @access  Public

export const createCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const category = await Category.create(req.body)

        res.status(201).json({
            success: true,
            data: category
        })
    } catch (error) {
        next(error)
    }
}

// @desc    Update category
// @route   PUT /api/categories/:id
// @access  Public
export const updateCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const category = await Category.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        )
        if (!category) {
            return res.status(404).json({
                success: false,
                error: 'Category not found'
            })
        }

        res.status(200).json({
            success: true,
            data: category
        })
    } catch (error) {
        next(error)
    }
}

// @desc    Delete category
// @route   DELETE /api/categories/:id
// @access  Public
export const deleteCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const category = await Category.findById(req.params.id)

        if (!category) {
            return res.status(404).json({
                success: false,
                error: 'Category not found'
            })
        }
        await Category.findByIdAndDelete(req.params.id)

        res.status(200).json({
            success: true,
            data: {}
        })
    } catch (error) {
        next(error)
    }
}