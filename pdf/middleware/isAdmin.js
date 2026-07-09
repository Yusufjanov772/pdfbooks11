const Admin = require("../models/Admin");


const isAdmin = async(req,res,next)=>{


try{


const telegram_id =
req.headers.telegram_id;



if(!telegram_id){

return res.status(401).json({

success:false,
message:"Telegram ID kerak"

});

}



const admin =
await Admin.findOne({

where:{
telegram_id
}

});



if(!admin){

return res.status(403).json({

success:false,
message:"Admin emas"

});

}



req.admin=admin;


next();



}catch(error){


res.status(500).json({

success:false,
message:error.message

});


}


};



module.exports=isAdmin;