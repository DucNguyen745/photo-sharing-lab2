import React, { useEffect, useState } from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";
import { useLocation } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

/**
 * TopBar: bên trái là tên sinh viên, bên phải là ngữ cảnh trang hiện tại.
 * Tên user lấy từ backend vì ID trong database khác ID của dữ liệu giả cũ.
 */
function TopBar() {
  const location = useLocation();
  const [, page, userId] = location.pathname.split("/");
  const [context, setContext] = useState("");

  useEffect(() => {
    if ((page === "users" || page === "photos") && userId) {
      fetchModel(`/user/${userId}`)
        .then((user) => {
          const name = `${user.first_name} ${user.last_name}`;
          setContext(page === "photos" ? `Photos of ${name}` : name);
        })
        .catch(() => setContext(""));
    } else {
      setContext("");
    }
  }, [page, userId]);

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar>
        <Typography variant="h6" color="inherit" sx={{ flexGrow: 1 }}>
          Nguyễn Xuân Đức
        </Typography>
        <Typography variant="h6" color="inherit">
          {context}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
