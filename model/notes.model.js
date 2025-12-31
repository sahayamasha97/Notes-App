const mongoose = require("mongoose");

const notesSchema = mongoose.Schema({

    notes:{
        type:String,
        require: true
    }

})

const notes = mongoose.model("notes", notesSchema);
module.exports= notes;