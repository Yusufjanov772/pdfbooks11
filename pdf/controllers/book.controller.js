const { Book, Category } = require("../models");



const createBook = async (req, res) => {

    try {

        const {
            title,
            author,
            description,
            language,
            pages,
            category_id
        } = req.body;



        if (!title || !author) {

            return res.status(400).json({
                success: false,
                message: "Title va author kerak"
            });

        }



        if (!category_id) {

            return res.status(400).json({
                success: false,
                message: "Category ID kerak"
            });

        }



        const pdf = req.files?.pdf
            ? req.files.pdf[0].filename
            : null;



        const cover = req.files?.cover
            ? req.files.cover[0].filename
            : null;



        if (!pdf) {

            return res.status(400).json({
                success: false,
                message: "PDF file kerak"
            });

        }



        const category = await Category.findByPk(
            category_id
        );



        if (!category) {

            return res.status(404).json({
                success: false,
                message: "Category topilmadi"
            });

        }



        const book = await Book.create({

            title,

            author,

            description,

            language,

            pages,

            category_id,

            cover_image: cover,

            pdf_file: pdf

        });



        res.status(201).json({

            success: true,

            message: "Book yaratildi",

            data: book

        });



    } catch (error) {


        res.status(500).json({

            success: false,

            message: error.message

        });


    }

};







const getBooks = async (req, res) => {


    try {


        const books = await Book.findAll({

            include: [

                {
                    model: Category,
                    as: "category"
                }

            ],


            order: [
                ["id", "DESC"]
            ]

        });



        res.json({

            success: true,

            count: books.length,

            data: books

        });



    } catch (error) {


        res.status(500).json({

            success: false,

            message: error.message

        });


    }


};







const getBookById = async (req, res) => {


    try {


        const book = await Book.findByPk(

            req.params.id,

            {

                include: [

                    {
                        model: Category,
                        as: "category"
                    }

                ]

            }

        );



        if (!book) {

            return res.status(404).json({

                success: false,

                message: "Book topilmadi"

            });

        }



        await book.increment(
            "views"
        );



        res.json({

            success: true,

            data: book

        });



    } catch (error) {


        res.status(500).json({

            success: false,

            message: error.message

        });


    }


};







const updateBook = async (req, res) => {


    try {


        const book =
            await Book.findByPk(
                req.params.id
            );



        if (!book) {

            return res.status(404).json({

                success: false,

                message: "Book topilmadi"

            });

        }



        const cover =
            req.files?.cover
                ?
                req.files.cover[0].filename
                :
                book.cover_image;



        const pdf =
            req.files?.pdf
                ?
                req.files.pdf[0].filename
                :
                book.pdf_file;



        await book.update({

            title:
                req.body.title || book.title,


            author:
                req.body.author || book.author,


            description:
                req.body.description || book.description,


            language:
                req.body.language || book.language,


            pages:
                req.body.pages || book.pages,


            category_id:
                req.body.category_id || book.category_id,


            cover_image: cover,


            pdf_file: pdf

        });



        res.json({

            success: true,

            message: "Book yangilandi",

            data: book

        });



    } catch (error) {


        res.status(500).json({

            success: false,

            message: error.message

        });


    }


};







const deleteBook = async (req, res) => {


    try {


        const book =
            await Book.findByPk(
                req.params.id
            );



        if (!book) {

            return res.status(404).json({

                success: false,

                message: "Book topilmadi"

            });

        }



        await book.destroy();



        res.json({

            success: true,

            message: "Book o'chirildi"

        });



    } catch (error) {


        res.status(500).json({

            success: false,

            message: error.message

        });


    }


};







const addDownload = async (req, res) => {


    try {


        const book =
            await Book.findByPk(
                req.params.id
            );



        if (!book) {

            return res.status(404).json({

                success: false,

                message: "Book topilmadi"

            });

        }



        await book.increment(
            "downloads"
        );



        res.json({

            success: true,

            message: "Download qo'shildi"

        });



    } catch (error) {


        res.status(500).json({

            success: false,

            message: error.message

        });


    }


};







const addView = async (req, res) => {


    try {


        const book =
            await Book.findByPk(
                req.params.id
            );



        if (!book) {

            return res.status(404).json({

                success: false,

                message: "Book topilmadi"

            });

        }



        await book.increment(
            "views"
        );



        res.json({

            success: true,

            message: "View qo'shildi"

        });



    } catch (error) {


        res.status(500).json({

            success: false,

            message: error.message

        });


    }


};




module.exports = {

    createBook,

    getBooks,

    getBookById,

    updateBook,

    deleteBook,

    addDownload,

    addView

};