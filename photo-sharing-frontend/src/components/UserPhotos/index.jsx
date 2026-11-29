import React, { useEffect, useState } from "react";
import { Card, CardContent, CardMedia, Divider, Typography } from "@mui/material";
import { Link, useParams } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

function formatDate(dateTime) {
  return new Date(dateTime).toLocaleString("vi-VN");
}

/**
 * UserPhotos: ảnh và bình luận của 1 user, lấy từ backend (/photo/photosOfUser/:id).
 */
function UserPhotos() {
  const { userId } = useParams();
  const [photos, setPhotos] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setPhotos(null);
    setError("");
    fetchModel(`/photo/photosOfUser/${userId}`)
      .then((data) => setPhotos(data))
      .catch(() => setError("Không tải được ảnh của người dùng."));
  }, [userId]);

  if (error) return <Typography>{error}</Typography>;
  if (!photos) return <Typography>Đang tải...</Typography>;
  if (photos.length === 0) return <Typography>Người dùng này chưa có ảnh nào.</Typography>;

  return (
    <div>
      {photos.map((photo) => (
        <Card key={photo._id} variant="outlined" className="photo-card">
          <CardMedia
            component="img"
            className="photo-image"
            image={`/images/${photo.file_name}`}
            alt={photo.file_name}
          />
          <CardContent>
            <Typography variant="caption" color="text.secondary">
              Đăng lúc: {formatDate(photo.date_time)}
            </Typography>
            <Divider className="photo-divider" />
            <Typography variant="subtitle1">Bình luận ({photo.comments.length})</Typography>

            {photo.comments.map((c) => (
              <div key={c._id} className="comment">
                <Typography variant="body2">
                  {c.user ? (
                    <Link to={`/users/${c.user._id}`}>
                      {c.user.first_name} {c.user.last_name}
                    </Link>
                  ) : (
                    "Người dùng không xác định"
                  )}
                  <span className="comment-date"> · {formatDate(c.date_time)}</span>
                </Typography>
                <Typography variant="body2">{c.comment}</Typography>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default UserPhotos;
