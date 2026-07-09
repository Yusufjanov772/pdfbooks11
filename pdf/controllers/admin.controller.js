const Admin = require("../models/Admin");



/*
========================
GET ALL ADMINS
========================
*/

const getAdmins = async (req, res) => {

    try {


        const admins = await Admin.findAll({

            order: [
                ["id", "DESC"]
            ]

        });



        res.json({

            success: true,

            data: admins

        });



    } catch (error) {


        res.status(500).json({

            success: false,

            message: error.message

        });


    }

};





/*
========================
ADD NEW ADMIN
========================
*/

const addAdmin = async (req, res) => {

    try {


        const {
            telegram_id,
            username
        } = req.body;



        if (!telegram_id) {


            return res.status(400).json({

                success:false,

                message:"Telegram ID kerak"

            });


        }



        const existAdmin =
        await Admin.findOne({

            where:{
                telegram_id
            }

        });



        if(existAdmin){


            return res.status(400).json({

                success:false,

                message:"Bu user allaqachon admin"

            });


        }




        const admin =
        await Admin.create({

            telegram_id,

            username: username || null,


            added_by:
            req.admin.telegram_id

        });





        res.status(201).json({

            success:true,

            message:"Admin qo'shildi",

            data:admin

        });



    } catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }

};






/*
========================
DELETE ADMIN
========================
*/

const removeAdmin = async (req,res)=>{


    try{


        const {id}=req.params;



        const admin =
        await Admin.findByPk(id);



        if(!admin){


            return res.status(404).json({

                success:false,

                message:"Admin topilmadi"

            });


        }





        // o'zini o'chirishni bloklash

        if(
            admin.telegram_id ===
            req.admin.telegram_id
        ){


            return res.status(400).json({

                success:false,

                message:"O'zingizni adminlikdan chiqara olmaysiz"

            });


        }





        await admin.destroy();



        res.json({

            success:true,

            message:"Admin o'chirildi"

        });




    }catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }


};






module.exports = {

    getAdmins,

    addAdmin,

    removeAdmin

};