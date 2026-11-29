const express = require("express");
const mongoose = require("mongoose");
const Photo = require("../db/photoModel");
const User = require("../db/userModel");
const router = express.Router();

/**
 * GET /api/photo/photosOfUser/:id
 * Trả về tất cả ảnh của user, mỗi ảnh có:
 *   _id, user_id, file_name, date_time, comments
 * Mỗi comment có: _id, comment, date_time, user { _id, first_name, last_name }
 * id không hợp lệ hoặc user không tồn tại -> HTTP 400.
 */
router.get("/photosOfUser/:id", async (request, response) => {
  const id = request.params.id;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return response.status(400).json({ message: `ID không hợp lệ: ${id}` });
  }

  try {
    // Lấy user và ảnh của user cùng lúc (song song)
    const [user, photos] = await Promise.all([
      User.findById(id).select("_id").lean(),
      Photo.find({ user_id: id })
        .select("_id user_id file_name date_time comments")
        .lean(),
    ]);

    if (!user) {
      return response.status(400).json({ message: `Không tìm thấy user có ID ${id}` });
    }

    // Gom ID của tất cả người bình luận, lấy thông tin của họ bằng 1 truy vấn
    const commenterIds = [];
    photos.forEach((photo) => {
      (photo.comments || []).forEach((c) => commenterIds.push(c.user_id));
    });
    const commenters = await User.find({ _id: { $in: commenterIds } })
      .select("_id first_name last_name")
      .lean();

    const userMap = {};
    commenters.forEach((u) => {
      userMap[u._id.toString()] = u;
    });

    // Tạo object mới đúng định dạng frontend cần (không sửa object Mongoose)
    const result = photos.map((photo) => ({
      _id: photo._id,
      user_id: photo.user_id,
      file_name: photo.file_name,
      date_time: photo.date_time,
      comments: (photo.comments || []).map((c) => ({
        _id: c._id,
        comment: c.comment,
        date_time: c.date_time,
        user: userMap[String(c.user_id)] || null,
      })),
    }));

    response.status(200).json(result);
  } catch (error) {
    response.status(500).json({ message: "Lỗi server khi lấy ảnh của user." });
  }
});

module.exports = router;
