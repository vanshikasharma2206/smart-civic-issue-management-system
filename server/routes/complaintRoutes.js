const express = require("express");
const {
  createComplaint,
  getComplaints,
  updateComplaintStatus,
  deleteComplaint,
  complaintCreateValidation,
  complaintListValidation,
  updateStatusValidation,
} = require("../controllers/complaintController");
const { protect, authorize } = require("../middleware/authMiddleware");
const validate = require("../middleware/validateMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

router
  .route("/")
  .post(protect, authorize("citizen", "admin"), upload.single("image"), complaintCreateValidation, validate, createComplaint)
  .get(protect, complaintListValidation, validate, getComplaints);

router
  .route("/:id/status")
  .patch(protect, authorize("admin"), updateStatusValidation, validate, updateComplaintStatus);

router.route("/:id").delete(protect, authorize("admin"), deleteComplaint);

module.exports = router;
