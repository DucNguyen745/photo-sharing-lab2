import React, { useEffect, useState } from "react";
import { Button, Card, CardActions, CardContent, Typography } from "@mui/material";
import { Link, useParams } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

/**
 * UserDetail: thông tin chi tiết của 1 user, lấy từ backend (/user/:id).
 */
function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setUser(null);
    setError("");
    fetchModel(`/user/${userId}`)
      .then((data) => setUser(data))
      .catch(() => setError("Không tìm thấy người dùng."));
  }, [userId]); // gọi lại khi đổi sang user khác

  if (error) return <Typography>{error}</Typography>;
  if (!user) return <Typography>Đang tải...</Typography>;

  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="h5" gutterBottom>
          {user.first_name} {user.last_name}
        </Typography>
        <Typography><b>Location:</b> {user.location}</Typography>
        <Typography><b>Occupation:</b> {user.occupation}</Typography>
        <Typography><b>Description:</b> {user.description}</Typography>
      </CardContent>
      <CardActions>
        <Button variant="contained" component={Link} to={`/photos/${user._id}`}>
          Xem ảnh của {user.first_name}
        </Button>
      </CardActions>
    </Card>
  );
}

export default UserDetail;
