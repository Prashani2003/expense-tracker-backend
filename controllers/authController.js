const connection = require("../db/database");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


exports.register = (req, res) => {
    const { name, email, password } = req.body;

    const hashedPassword = bcrypt.hashSync(password, 10);

    const sql = "INSERT INTO users (name, email, password) VALUES (?,?,?)";

    connection.query(sql, [name, email, hashedPassword], (err) => {
        if (err) return res.status(500).json(err);

        res.json({ message: "User Registered Successfully " });
    });
};


exports.login = (req, res) => {
    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email=?";

    connection.query(sql, [email], (err, result) => {
        if (err) return res.status(500).json(err);

        if (result.length === 0)
            return res.status(404).json({ message: "User Not Found " });

        const email = result[0];

        const isMatch = bcrypt.compareSync(password, email.password);

        if (!isMatch)
            return res.status(401).json({ message: "Invalid Password " });
        
        const token = jwt.sign(
            { userId: user.id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );


        res.json({
            message: "Login Successful ", 
            token: token,
        });
    });
};
