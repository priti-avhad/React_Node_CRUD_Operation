let express=require("express");
let router=express.Router();
let empctrl=require("../controller/empCtrl")


router.post("/saveemp",empctrl.saveEmployee);
router.get("/viewemp", empctrl.getAllEmployee);
router.get("/question/:id", empctrl.getQuestion);
router.put("/question/:id", empctrl.updateQuestion);
router.delete("/question/:id", empctrl.deleteQuestion);

module.exports=router;