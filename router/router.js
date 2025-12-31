const express = require("express");
const {registerApi, loginApi} = require("../controller/user.controller");
const {createNotes,deleteNotes, updateNotes, getAllNotes}= require("../controller/notes.controller");
const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/register", registerApi);              // http://localhost:8081/register                                (anyone)
router.post("/login", loginApi);                    // http://localhost:8081/login                                   (anyone)


router.post("/create/note", createNotes);           // http://localhost:8081/create/note                             (user)
router.delete("/delete/notes/:id",deleteNotes);    // http://localhost:8081/delete/notes/id                         (user)
router.put("/update/notes/:id",updateNotes);       // http://localhost:8081/update/notes/id                         (user)
router.get("/notes", getAllNotes);                  // http://localhost:8081/notes                                   (user)

module.exports = router;