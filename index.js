const express = require("express");
const app = express();

app.use(express.json());

// Temporary in-memory database
let users = [];

/* =========================
   CREATE USER (POST)
========================= */
app.post("/users", (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name
    };

    users.push(newUser);

    res.status(201).json({
        message: "User created successfully",
        user: newUser
    });
});

/* =========================
   GET ALL USERS (GET)
========================= */
app.get("/users", (req, res) => {
    res.json(users);
});

/* =========================
   GET SINGLE USER (GET)
========================= */
app.get("/users/:id", (req, res) => {
    const user = users.find(u => u.id == req.params.id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
});

/* =========================
   UPDATE USER (PUT)
========================= */
app.put("/users/:id", (req, res) => {
    const user = users.find(u => u.id == req.params.id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    user.name = req.body.name;

    res.json({
        message: "User updated successfully",
        user
    });
});

/* =========================
   DELETE USER (DELETE)
========================= */
app.delete("/users/:id", (req, res) => {
    users = users.filter(u => u.id != req.params.id);

    res.json({
        message: "User deleted successfully"
    });
});

/* =========================
   START SERVER
========================= */
app.listen(5000, () => {
    console.log("Server running on port 5000");
});