const mongoose=require('mongoose');

const ConnectDB=async function () {
    try {
        console.log("DataBase is Connection.....");
        await mongoose.connect(process.env.DB_CONNECT);
        console.log("Database Connected !")
    } catch (error) {
        console.log(error);
    }
}

module.exports=ConnectDB;