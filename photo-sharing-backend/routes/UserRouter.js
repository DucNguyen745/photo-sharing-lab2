const express = require("express");
const mongoose = require("mongoose");
const User = require("../db/userModel");
const router = express.Router();

/**
 * GET /api/user/list
 * Trả về danh sách user cho thanh bên: chỉ gồm _id, first_name, last_name.
 */
router.get("/list", async (request, response) => {
  try {
    const users = await User.find({}).select("_id first_name last_name").lean();
    response.status(200).json(users);
  } catch (error) {
    response.status(500).json({ message: "Lỗi server khi lấy danh sách user." });
  }
});

/**
 * GET /api/user/:id
 * Trả về thông tin chi tiết của 1 user.
 * id không hợp lệ hoặc không tồn tại -> HTTP 400.
 */
router.get("/:id", async (request, response) => {
  const id = request.params.id;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return response.status(400).json({ message: `ID không hợp lệ: ${id}` });
  }

  try {
    const user = await User.findById(id)
      .select("_id first_name last_name location description occupation")
      .lean();

    if (!user) {
      return response.status(400).json({ message: `Không tìm thấy user có ID ${id}` });
    }
    response.status(200).json(user);
  } catch (error) {
    response.status(500).json({ message: "Lỗi server khi lấy thông tin user." });
  }
});

module.exports = router;
