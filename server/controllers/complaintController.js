const { body, query } = require("express-validator");
const path = require("path");
const Complaint = require("../models/Complaint");
const { uploadToCloudinary } = require("../utils/uploadService");

const complaintCreateValidation = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("description").trim().notEmpty().withMessage("Description is required"),
  body("location").trim().notEmpty().withMessage("Location is required"),
  body("lat").optional().isFloat({ min: -90, max: 90 }).withMessage("Invalid latitude"),
  body("lng").optional().isFloat({ min: -180, max: 180 }).withMessage("Invalid longitude"),
];

const complaintListValidation = [
  query("page").optional().isInt({ min: 1 }).withMessage("Page must be >= 1"),
  query("limit").optional().isInt({ min: 1, max: 100 }).withMessage("Limit must be 1-100"),
];

const updateStatusValidation = [
  body("status")
    .isIn(["pending", "in_progress", "resolved"])
    .withMessage("Invalid status value"),
];

const getImageUrl = async (req) => {
  if (!req.file) {
    return "";
  }

  const cloudinaryUrl = await uploadToCloudinary(req.file.path);
  if (cloudinaryUrl) {
    return cloudinaryUrl;
  }

  return `${req.protocol}://${req.get("host")}/uploads/${path.basename(req.file.path)}`;
};

const createComplaint = async (req, res, next) => {
  try {
    const imageUrl = await getImageUrl(req);
    const complaint = await Complaint.create({
      title: req.body.title,
      description: req.body.description,
      imageUrl,
      location: {
        address: req.body.location,
        coordinates: {
          lat: req.body.lat || undefined,
          lng: req.body.lng || undefined,
        },
      },
      createdBy: req.user._id,
    });

    res.status(201).json({ message: "Complaint submitted", complaint });
  } catch (error) {
    next(error);
  }
};

const getComplaints = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      search,
      location,
      startDate,
      endDate,
      mine,
    } = req.query;

    const filter = {};

    if (status) filter.status = status;
    if (location) filter["location.address"] = { $regex: location, $options: "i" };
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }

    if (req.user.role === "citizen" || mine === "true") {
      filter.createdBy = req.user._id;
    }

    const pageNumber = Number(page);
    const pageSize = Number(limit);
    const skip = (pageNumber - 1) * pageSize;

    const [complaints, total] = await Promise.all([
      Complaint.find(filter)
        .populate("createdBy", "name email role")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(pageSize),
      Complaint.countDocuments(filter),
    ]);

    res.json({
      complaints,
      pagination: {
        total,
        page: pageNumber,
        pages: Math.ceil(total / pageSize),
        limit: pageSize,
      },
    });
  } catch (error) {
    next(error);
  }
};

const updateComplaintStatus = async (req, res, next) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      const err = new Error("Complaint not found");
      err.statusCode = 404;
      throw err;
    }

    complaint.status = req.body.status;
    await complaint.save();

    res.json({ message: "Complaint status updated", complaint });
  } catch (error) {
    next(error);
  }
};

const deleteComplaint = async (req, res, next) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      const err = new Error("Complaint not found");
      err.statusCode = 404;
      throw err;
    }

    await complaint.deleteOne();
    res.json({ message: "Complaint deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createComplaint,
  getComplaints,
  updateComplaintStatus,
  deleteComplaint,
  complaintCreateValidation,
  complaintListValidation,
  updateStatusValidation,
};
