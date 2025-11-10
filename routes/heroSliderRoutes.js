const express = require("express");
const router = express.Router();
const controller = require("../controllers/heroSliderController");

router.get("/", controller.getHeroSliders);
router.post("/", controller.createHeroSlider);
router.put("/:id", controller.updateHeroSlider);
router.delete("/:id", controller.deleteHeroSlider);

module.exports = router;
