import dotenv from "dotenv";


dotenv.config();

function handleError(err, req, res, next){
    const response ={
        message: err.message,
    }
    if(process.env.NODE_ENVIRONMENT === "development"){
        response.stack = err.stack;
    }
    res.status(err.status).json(response)
}


export default handleError;


//production ke wakt ham stack error nhi bhejte hai...........
// development ke wakt ham stack error bhejte hai...........

//IMPORT JAB HAM KARTE HAI TO DOTENV FILE JIS FILE ME HAM CONFIG FILE KO COLL KARTE HAI USI FILE BAS ME ACCESS KAR SAKTE HAI
//YE EK problems hai import ke sath ,invirnment acces chahiye useme call karna padta hai config ko



//validation -=== check karna ki data sahi formet me aa rha hai ya nhi...
//validation register or controller ke beech me use karte hai
//validation means controller ke under data sahi format me aa rha hai ya nhi check karna 