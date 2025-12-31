const notesModel = require("../model/notes.model");

const createNotes = async (req, res) => {
    const { notes } = req.body;

    try {

        if (!notes) {
            res.status(400).json({ message: "all feilds are required" });
        }

        const newNotes = new notesModel({ notes });
        await newNotes.save();
        res.status(201).json({ message: "notes added" });

    } catch (err) {
        res.status(500).json({ message: "Notes added failed" });
    }

};


const deleteNotes = async (req, res) => {
    const { id } = req.params;

    try {

        if (!id) {
            res.status(400).json({ message: "Notes Id is required" });
        }

        const deletedNotes = await notesModel.findByIdAndDelete(id);
        res.status(200).json({ message: "notes Deleted" });
    }
    catch (err) {
        res.status(500).json.message({ message: "Notes deletion is failed" });
    }
};


const updateNotes = async (req, res) => {
    const { id } = req.params;
    const { notes } = req.body;

    try {

        if (!id || !notes) {
            res.status(400).json({ message: "Notes Id is required" });
        }
        const updatedNotes = await notesModel.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json({message:"updation successfully completed"} ,updateNotes);
    }
    catch(err){
        res.status(500).json({message: "notes Updation Failed"});
    }
};

const getAllNotes = async(req, res)=>{

    try{
        const allNotes = await notesModel.find();
        res.status(200).json(allNotes);
    }
    catch(err){
        res.status(500).json({message:"fetching notes is failed!"});
    }

};


module.exports = { createNotes, deleteNotes, updateNotes, getAllNotes };