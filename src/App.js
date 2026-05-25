import React, { useState } from "react";

import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  TextField,
  MenuItem,
} from "@mui/material";

import {
  Add,
  Logout,
} from "@mui/icons-material";

const drawerWidth = 260;

export default function App() {
  const [isAuth, setIsAuth] = useState(false);

  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [page, setPage] = useState("dashboard");

  const bugs = [
    {
      id: "#125",
      title: "Authentication error",
      status: "Open",
      priority: "High",
      author: "tester",
      created: "2026-04-12",
    },
    {
      id: "#124",
      title: "Incorrect data display",
      status: "In Progress",
      priority: "Medium",
      author: "developer",
      created: "2026-03-28",
    },
    {
      id: "#123",
      title: 'Save button inactive',
      status: "Open",
      priority: "High",
      author: "tester",
      created: "2026-04-03",
    },
    {
      id: "#122",
      title: "500 error on report page",
      status: "Closed",
      priority: "Low",
      author: "admin",
      created: "2026-03-17",
    },
    {
      id: "#121",
      title: "Incorrect form validation",
      status: "In Progress",
      priority: "Medium",
      author: "developer",
      created: "2026-04-08",
    },
  ];

  const users = [
    {
      id: 1,
      login: "admin",
      role: "Administrator",
      email: "admin@bugtracking.local",
      status: "Active",
    },
    {
      id: 2,
      login: "developer",
      role: "Developer",
      email: "developer@bugtracking.local",
      status: "Active",
    },
    {
      id: 3,
      login: "tester",
      role: "Tester",
      email: "tester@bugtracking.local",
      status: "Active",
    },
    {
      id: 4,
      login: "user",
      role: "User",
      email: "user@bugtracking.local",
      status: "Blocked",
    },
  ];

  const logs = [
    "2026-04-15 10:24 — admin created BUG #125",
    "2026-04-15 11:02 — developer updated BUG #124",
    "2026-04-16 09:47 — tester created new bug report",
    "2026-04-16 13:15 — admin blocked user account",
    "2026-04-17 08:55 — developer closed BUG #122",
  ];

  const menuItems = [
    { text: "Dashboard", key: "dashboard" },
    { text: "Bug Reports", key: "bugs" },
    { text: "Create Bug", key: "create" },
    { text: "Admin Panel", key: "admin" },
    { text: "Reports", key: "reports" },
    { text: "Settings", key: "settings" },
  ];

  // LOGIN SCREEN
  if (!isAuth) {
    return (
      <Box
        sx={{
          height: "100vh",
          background: "#0f172a",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Card sx={{ width: 400, borderRadius: 4 }}>
          <CardContent sx={{ p: 4 }}>
            <Typography
              variant="h4"
              fontWeight="bold"
              gutterBottom
            >
              BUGTRACKING
            </Typography>

            <Typography color="text.secondary" mb={3}>
              Secure Bug Tracking System
            </Typography>

            <TextField
              fullWidth
              label="Login"
              sx={{ mb: 2 }}
              value={login}
              onChange={(e) => setLogin(e.target.value)}
            />

            <TextField
              fullWidth
              type="password"
              label="Password"
              sx={{ mb: 2 }}
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={() => {
                if (
                  (login === "admin" &&
                    password === "admin123") ||
                  (login === "developer" &&
                    password === "dev123") ||
                  (login === "tester" &&
                    password === "test123")
                ) {
                  setIsAuth(true);
                  setError("");
                } else {
                  setError(
                    "Invalid login or password"
                  );
                }
              }}
            >
              Sign In
            </Button>

            <Typography
              color="error"
              sx={{ mt: 2 }}
            >
              {error}
            </Typography>
          </CardContent>
        </Card>
      </Box>
    );
  }

  const renderContent = () => {
    switch (page) {
      case "dashboard":
        return (
          <>
            <Grid
              container
              spacing={3}
              sx={{ mb: 4 }}
            >
              <StatCard
                title="Critical Bugs"
                value="4"
              />

              <StatCard
                title="Open Issues"
                value="12"
              />

              <StatCard
                title="Protected APIs"
                value="18"
              />

              <StatCard
                title="Resolved"
                value="37"
              />
            </Grid>

            <BugTable bugs={bugs} />
          </>
        );

      case "bugs":
        return <BugTable bugs={bugs} />;

      case "create":
        return (
          <Card sx={{ borderRadius: 4 }}>
            <CardContent>
              <Typography
                variant="h5"
                gutterBottom
              >
                Create Bug Report
              </Typography>

              <TextField
                fullWidth
                label="Bug Title"
                sx={{ mb: 3 }}
              />

              <TextField
                fullWidth
                multiline
                rows={4}
                label="Description"
                sx={{ mb: 3 }}
              />

              <TextField
                select
                fullWidth
                label="Priority"
                sx={{ mb: 3 }}
              >
                <MenuItem value="High">
                  High
                </MenuItem>

                <MenuItem value="Medium">
                  Medium
                </MenuItem>

                <MenuItem value="Low">
                  Low
                </MenuItem>
              </TextField>

              <TextField
                select
                fullWidth
                label="Status"
                sx={{ mb: 3 }}
              >
                <MenuItem value="Open">
                  Open
                </MenuItem>

                <MenuItem value="In Progress">
                  In Progress
                </MenuItem>

                <MenuItem value="Closed">
                  Closed
                </MenuItem>
              </TextField>

              <TextField
                fullWidth
                label="Assign To"
                sx={{ mb: 3 }}
              />

              <Button variant="contained">
                Submit Bug
              </Button>
            </CardContent>
          </Card>
        );

      case "admin":
        return (
          <>
            <Card
              sx={{
                borderRadius: 4,
                mb: 4,
              }}
            >
              <CardContent>
                <Typography
                  variant="h5"
                  gutterBottom
                >
                  Admin Panel
                </Typography>

                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>ID</TableCell>
                      <TableCell>
                        Login
                      </TableCell>
                      <TableCell>
                        Role
                      </TableCell>
                      <TableCell>
                        Email
                      </TableCell>
                      <TableCell>
                        Status
                      </TableCell>
                      <TableCell>
                        Actions
                      </TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>
                          {user.id}
                        </TableCell>

                        <TableCell>
                          {user.login}
                        </TableCell>

                        <TableCell>
                          {user.role}
                        </TableCell>

                        <TableCell>
                          {user.email}
                        </TableCell>

                        <TableCell>
                          {user.status}
                        </TableCell>

                        <TableCell>
                          <Box
                            sx={{
                              display: "flex",
                              gap: 1,
                            }}
                          >
                            <Button
                              variant="outlined"
                              size="small"
                            >
                              ✏
                            </Button>

                            <Button
                              variant="outlined"
                              color="error"
                              size="small"
                            >
                              🗑
                            </Button>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card sx={{ borderRadius: 4 }}>
              <CardContent>
                <Typography
                  variant="h5"
                  gutterBottom
                >
                  Action Log
                </Typography>

                {logs.map((log, index) => (
                  <Typography
                    key={index}
                    sx={{ mb: 1 }}
                  >
                    • {log}
                  </Typography>
                ))}
              </CardContent>
            </Card>
          </>
        );

      case "reports":
        return (
          <Card sx={{ borderRadius: 4 }}>
            <CardContent>
              <Typography variant="h5">
                Reports & Analytics
              </Typography>

              <Typography sx={{ mt: 2 }}>
                Total vulnerabilities detected:
                57
              </Typography>

              <Typography>
                Critical vulnerabilities: 4
              </Typography>

              <Typography>
                Average response time: 2h
              </Typography>
            </CardContent>
          </Card>
        );

      case "settings":
        return (
          <Card sx={{ borderRadius: 4 }}>
            <CardContent>
              <Typography variant="h5">
                Security Settings
              </Typography>

              <ul>
                <li>
                  JWT Authentication Enabled
                </li>

                <li>
                  HTTPS Encryption Enabled
                </li>

                <li>
                  RBAC Access Control Enabled
                </li>
              </ul>
            </CardContent>
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        background: "#f1f5f9",
      }}
    >
      {/* SIDEBAR */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,

          "& .MuiDrawer-paper": {
            width: drawerWidth,
            backgroundColor: "#0f172a",
            color: "white",
            padding: 2,
          },
        }}
      >
        <Typography
          variant="h5"
          sx={{
            mb: 4,
            mt: 2,
            fontWeight: "bold",
            color: "#38bdf8",
          }}
        >
          BUGTRACKING
        </Typography>

        <List>
          {menuItems.map((item) => (
            <ListItemButton
              key={item.key}
              selected={page === item.key}
              onClick={() =>
                setPage(item.key)
              }
              sx={{
                borderRadius: 3,
                mb: 1,
              }}
            >
              <ListItemText
                primary={item.text}
              />
            </ListItemButton>
          ))}
        </List>

        <Button
          startIcon={<Logout />}
          variant="contained"
          color="error"
          sx={{
            mt: "auto",
            borderRadius: 3,
          }}
          onClick={() =>
            setIsAuth(false)
          }
        >
          Logout
        </Button>
      </Drawer>

      {/* MAIN CONTENT */}
      <Box
        sx={{
          flexGrow: 1,
          p: 4,
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent:
              "space-between",
            mb: 4,
          }}
        >
          <Box>
            <Typography
              variant="h4"
              fontWeight="bold"
            >
              Secure Bug Tracking System
            </Typography>

            <Typography color="text.secondary">
              Methods for ensuring data
              security during Bug Tracking
              processing
            </Typography>
          </Box>

          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() =>
              setPage("create")
            }
          >
            Create Bug
          </Button>
        </Box>

        {renderContent()}
      </Box>
    </Box>
  );
}

function StatCard({ title, value }) {
  return (
    <Grid item xs={12} md={3}>
      <Card sx={{ borderRadius: 4 }}>
        <CardContent>
          <Typography color="text.secondary">
            {title}
          </Typography>

          <Typography
            variant="h3"
            fontWeight="bold"
            sx={{ mt: 2 }}
          >
            {value}
          </Typography>
        </CardContent>
      </Card>
    </Grid>
  );
}

function BugTable({ bugs }) {
  return (
    <Paper sx={{ borderRadius: 4 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Title</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>
              Priority
            </TableCell>
            <TableCell>Author</TableCell>
            <TableCell>
              Date Created
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {bugs.map((bug) => (
            <TableRow key={bug.id}>
              <TableCell>
                {bug.id}
              </TableCell>

              <TableCell>
                {bug.title}
              </TableCell>

              <TableCell>
                {bug.status}
              </TableCell>

              <TableCell>
                {bug.priority}
              </TableCell>

              <TableCell>
                {bug.author}
              </TableCell>

              <TableCell>
                {bug.created}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}