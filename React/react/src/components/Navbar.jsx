// import * as React from "react";
// import {
//   AppBar,
//   Box,
//   Toolbar,
//   Typography,
//   IconButton,
//   Menu,
//   MenuItem,
//   Drawer,
//   Divider,
//   Paper,
// } from "@mui/material";
// import MenuIcon from "@mui/icons-material/Menu";
// import AccountCircle from "@mui/icons-material/AccountCircle";
// import { Link } from "react-router-dom";
// import List from "@mui/material/List";
// import ListItem from "@mui/material/ListItem";
// import ListItemText from "@mui/material/ListItemText";
// import Users from "./Users";

// function Navbar() {
//   const [auth, setAuth] = React.useState(false);
//   const [anchorEl, setAnchorEl] = React.useState(null);
//   const [drawerOpen, setDrawerOpen] = React.useState(false);

//   const handleMenu = (event) => {
//     setAnchorEl(event.currentTarget);
//   };
//   const handleClose = () => {
//     setAnchorEl(null);
//   };
//   const handleLogin = () => {
//     setAuth(true);
//     handleClose();
//   };
//   const handleLogout = () => {
//     setAuth(false);
//     handleClose();
//   };

//   const toggleDrawer = (open) => () => {
//     setDrawerOpen(open);
//   };

//   return (
//     <>
//       <AppBar position="static">
//         <Toolbar>
//           <IconButton
//             size="large"
//             edge="start"
//             color="inherit"
//             aria-label="menu"
//             sx={{ mr: 2 }}
//             onClick={toggleDrawer(true)}
//           >
//             <MenuIcon />
//           </IconButton>
//           <Typography variant="h6" sx={{ flexGrow: 1 }}>
//             Navbar
//           </Typography>
//           <IconButton size="large" color="inherit" onClick={handleMenu}>
//             <AccountCircle />
//           </IconButton>
//           <Menu
//             anchorEl={anchorEl}
//             open={Boolean(anchorEl)}
//             onClose={handleClose}
//             anchorOrigin={{
//               vertical: "top",
//               horizontal: "right",
//             }}
//             transformOrigin={{
//               vertical: "top",
//               horizontal: "right",
//             }}
//           >
//             {auth ? (
//               <MenuItem onClick={handleLogout}>Logout</MenuItem>
//             ) : (
//               [
//                 <MenuItem key="login" onClick={handleLogin}>
//                   <Link to="/login" style={{ textDecoration: "none", color: "inherit" }}>
//                     Login
//                   </Link>
//                 </MenuItem>,
//                 <MenuItem key="signup" onClick={handleClose}>
//                   <Link to="/signup" style={{ textDecoration: "none", color: "inherit" }}>
//                     Signup
//                   </Link>
//                 </MenuItem>,
//               ]
//             )}
//           </Menu>
//         </Toolbar>
//       </AppBar>

//       {/* <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
//         <Box
//           sx={{ width: 350, padding: 2 }}
//           role="presentation"
//           onClick={toggleDrawer(false)}
//           onKeyDown={toggleDrawer(false)}
//         >
//           <Typography variant="h6" gutterBottom>
//             User List
//           </Typography>
//           <Divider />
//           <Users />
//         </Box>
//       </Drawer> */}
//       <Drawer open={drawerOpen} onClick={()=>setDrawerOpen(false)}>
//         <Typography variant="h6" padding={5} component="div">Users</Typography>
//         <Box width="350px" >
//            <List>
//             {["Login", "Signup", "Myprofile","Users"].map((text) => (
//               <ListItem button key={text}>
//                 <ListItemText primary={text} />
//               </ListItem>
//             ))}
//           </List>
//           <Paper>
//             <Users/>
//           </Paper>
//         </Box>
//       </Drawer>
//     </>
//   );
// }

// export default Navbar;

import * as React from "react";
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Drawer,
  Divider,
  Paper,
  List,
  ListItem,
  ListItemText,
  Button,
  Container,
} from "@mui/material";
import { useNavigate, Link } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import AccountCircle from "@mui/icons-material/AccountCircle";
import Users from "./Users";
import HomeIcon from '@mui/icons-material/Home';
function Navbar() {
  const [auth, setAuth] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [showUsers, setShowUsers] = React.useState(false);
  const navigate = useNavigate();

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogin = () => {
    setAuth(true);
    handleClose();
    navigate("/login");
  };

  const handleLogout = () => {
    setAuth(false);
    handleClose();
  };

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
            onClick={toggleDrawer(true)}
          >
            <MenuIcon />
          </IconButton>
<IconButton size="small" edge="end">
  <HomeIcon/>
</IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Navbar
          </Typography>
          <Button color="inherit" onClick={() => setShowUsers((prev) => !prev)}>
            {showUsers ? "Hide Users" : "Show Users"}
          </Button>

          <IconButton size="large" color="inherit" onClick={handleMenu}>
            <AccountCircle />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            anchorOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
          >
            {auth ? (
              <MenuItem onClick={handleLogout}>Logout</MenuItem>
            ) : (
              <>
                <MenuItem
                  onClick={() => {
                    handleClose();
                    navigate("/login");
                  }}
                >
                  Login
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    handleClose();
                    navigate("/signup");
                  }}
                >
                  Signup
                </MenuItem>
              </>
            )}
          </Menu>
        </Toolbar>
      </AppBar>

      <Drawer open={drawerOpen} onClose={toggleDrawer(false)}>
        <Box
          width="300px"
          role="presentation"
          onClick={toggleDrawer(false)}
          onKeyDown={toggleDrawer(false)}
        >
          <Typography variant="h6" padding={2}>
            Navigation
          </Typography>
          <Divider />
          <List>
            {[
              { text: "Login", to: "/login" },
              { text: "Signup", to: "/signup" },
              { text: "My Profile", to: "/myprofile" },
              { text: "Users", to: "/users" },
            ].map((item) => (
              <Link
                to={item.to}
                key={item.text}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <ListItem button>
                  <ListItemText primary={item.text} />
                </ListItem>
              </Link>
            ))}
          </List>
        </Box>
      </Drawer>

      {showUsers && (
        <Container sx={{ mt: 4 }}>
          <Paper elevation={3} sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Users
            </Typography>
            <Users />
          </Paper>
        </Container>
      )}
    </>
  );
}

export default Navbar;
