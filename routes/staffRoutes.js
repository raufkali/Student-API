const express = require("express");
const router = express.Router();

const controllers = require("../controllers/staffControllers");

router.route("/").get(controllers.getStaff).post(controllers.createStaff);
router
  .route("/:id")
  .get(controllers.getOneStaff)
  .put(controllers.updateOneStaff)
  .delete(controllers.deleteOneStaff);

module.exports = router;
