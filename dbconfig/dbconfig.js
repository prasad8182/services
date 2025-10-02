const mongoose = require("mongoose")

const conUrl = "mongodb+srv://prasadbathula9390_db_user:PuveB8G3xRl0gHek@mern4pmsept.ri0y6jg.mongodb.net/?retryWrites=true&w=majority&appName=Mern4pmsept"

mongoose.connect(conUrl)
    .then((con) => {
        // console.log('connected');
    })
    .catch((err) => {
        console.log(err);
    })
