const mongoose = require("mongoose");

const userSchema = mongoose.Schema({

    userName: {
        type: String,
        require: true
    },

    userEmail: {
        type:String,
        require:true
    },

    userPassword: {
        type:String,
        require:true

    },
    userRole:{
        type: String,
        enum: ['user', 'admin']

    }

})

const user= mongoose.model("users", userSchema);

module.exports = user;