const express = require("express");
const app     = express();

app.use(express.json());

app.use(function(req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, DELETE, PUT");
    next();
});

var users    = [];
var alerts   = [];
var contacts = [];

var adminEmail    = "admin@pepperspray.com";
var adminPassword = "admin123";

app.get("/", function(req, res) {
    res.send("Tech Pepperspray server is running!");
});

app.post("/register", function(req, res) {

    var username = req.body.username;
    var email    = req.body.email;
    var phone    = req.body.phone;
    var city     = req.body.city;
    var password = req.body.password;
    var role     = req.body.role || "user";

    if (!username || !email || !phone || !city || !password) {
        return res.json({
            success: false,
            message: "Please fill all fields"
        });
    }

    var existingUser = users.find(function(user) {
        return user.email === email;
    });

    if (existingUser) {
        return res.json({
            success: false,
            message: "Email already registered"
        });
    }

    var newUser = {
        username: username,
        email:    email,
        phone:    phone,
        city:     city,
        password: password,
        role:     role
    };

    users.push(newUser);

    res.json({
        success: true,
        message: "Account created successfully!"
    });

});

app.post("/login", function(req, res) {

    var email    = req.body.email;
    var password = req.body.password;
    console.log("Login attempt:");
    console.log("Email received:    " + email);
    console.log("Password received: " + password);
    console.log("Admin email:       " + adminEmail);
    console.log("Admin password:    " + adminPassword);
    console.log("Email match:       " + (email === adminEmail));
    console.log("Password match:    " + (password === adminPassword));

    if (email === adminEmail && password === adminPassword) {
        return res.json({
            success:  true,
            message:  "Admin login successful!",
            username: "Admin",
            city:     "",
            role:     "admin"
        });
    }

    var user = users.find(function(user) {
        return user.email === email && user.password === password;
    });

    if (!user) {
        return res.json({
            success: false,
            message: "Invalid email or password"
        });
    }

    res.json({
        success:  true,
        message:  "Login successful!",
        username: user.username,
        city:     user.city,
        role:     user.role
    });

});

app.get("/users", function(req, res) {
    res.json({
        success: true,
        users:   users
    });
});

app.delete("/users/:email", function(req, res) {

    var email = req.params.email;
    users     = users.filter(function(user) {
        return user.email !== email;
    });

    res.json({
        success: true,
        message: "User removed!"
    });

});

app.post("/sos", function(req, res) {

    var username = req.body.username;
    var city     = req.body.city;
    var time     = req.body.time;

    var newAlert = {
        id:       alerts.length + 1,
        username: username,
        city:     city,
        time:     time,
        status:   "pending"
    };

    alerts.push(newAlert);

    res.json({
        success: true,
        message: "SOS alert saved!",
        alert:   newAlert
    });

});

app.get("/alerts", function(req, res) {
    res.json({
        success: true,
        alerts:  alerts
    });
});

app.put("/alerts/:id", function(req, res) {

    var id    = parseInt(req.params.id);
    var alert = alerts.find(function(a) {
        return a.id === id;
    });

    if (alert) {
        alert.status = "resolved";
    }

    res.json({
        success: true,
        message: "Alert resolved!"
    });

});

app.post("/contacts", function(req, res) {

    var username = req.body.username;
    var name     = req.body.name;
    var phone    = req.body.phone;
    var email    = req.body.email;
    var relation = req.body.relation;

    if (!name || !phone || !relation) {
        return res.json({
            success: false,
            message: "Please fill all fields"
        });
    }

    var newContact = {
        id:       contacts.length + 1,
        username: username,
        name:     name,
        phone:    phone,
        email:    email,
        relation: relation
    };

    contacts.push(newContact);

    res.json({
        success: true,
        message: "Contact saved!",
        contact: newContact
    });

});

app.get("/contacts", function(req, res) {

    var username     = req.query.username;
    var userContacts = contacts.filter(function(contact) {
        return contact.username === username;
    });

    res.json({
        success:  true,
        contacts: userContacts
    });

});

app.delete("/contacts/:id", function(req, res) {

    var id   = parseInt(req.params.id);
    contacts = contacts.filter(function(contact) {
        return contact.id !== id;
    });

    res.json({
        success: true,
        message: "Contact deleted!"
    });

});

app.listen(3000, function() {
    console.log("✅ Server started on port 3000");
    console.log("✅ All routes ready!");
});