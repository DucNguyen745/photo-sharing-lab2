import React, { useEffect, useState } from "react";
import { Divider, List, ListItemButton, ListItemText, Typography } from "@mui/material";
import { Link, useLocation } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

/**
 * UserList: danh sách user ở thanh bên, lấy từ backend (/user/list).
 */
function UserList() {
  const [users, setUsers] = useState([]);
  const location = useLocation();

  useEffect(() => {
    fetchModel("/user/list")
      .then((data) => setUsers(data))
      .catch((err) => console.error(err));
  }, []); // chỉ gọi 1 lần khi component hiện ra

  return (
    <div>
      <Typography variant="h6">Users</Typography>
      <List component="nav">
        {users.map((user) => {
          const path = `/users/${user._id}`;
          return (
            <React.Fragment key={user._id}>
              <ListItemButton component={Link} to={path} selected={location.pathname === path}>
                <ListItemText primary={`${user.first_name} ${user.last_name}`} />
              </ListItemButton>
              <Divider />
            </React.Fragment>
          );
        })}
      </List>
    </div>
  );
}

export default UserList;
