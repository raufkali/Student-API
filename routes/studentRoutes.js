const express = require("express");
const router = express.Router();
const adminAuth = require("../middlewares/adminAuthHandler");
const controllers = require("../controllers/studControllers");
const studentAuth = require("../middlewares/antiStudHandler");
const validate = require("../middlewares/authTokenHandler");

router.use(validate);
router
  .route("/")
  .get(studentAuth, controllers.getStudents)
  .post(adminAuth, controllers.createStudents);
router
  .route("/:id")
  .get(studentAuth, controllers.getOneStudent)
  .put(adminAuth, controllers.updateOneStudent)
  .delete(adminAuth, controllers.deleteOneStudent);

module.exports = router;
