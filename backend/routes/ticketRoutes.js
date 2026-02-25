const express = require("express");
const router = express.Router();

const { protect, admin } = require("../middleware/authMiddleware");

const { createTicket, getMyTickets, getAllTickets, updateTicketStatus } = require("../controllers/ticketController");

// USER ROUTES
router.post("/", protect, createTicket);
router.get("/my", protect, getMyTickets);

// ADMIN ROUTES
router.get("/", protect, admin, getAllTickets);
router.put("/:id", protect, admin, updateTicketStatus);

module.exports = router;