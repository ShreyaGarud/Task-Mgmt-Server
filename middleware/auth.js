const jwt = require('jsonwebtoken');
require('dotenv').config();

function auth(req, res, next) {
    try {
       
        const authHeader = req.headers.authorization;

        console.log(authHeader);

        if (!authHeader) {
            return res.status(401).send({
                success: false,
                msg: "Please login"
            });
        }

        if (!authHeader.startsWith('Bearer ')) {
            return res.status(401).send({
                success: false,
                msg: "Not authorized: Invalid format"
            });
        }

        const token = authHeader.split(' ')[1];

        console.log(token);

        const decoded = jwt.verify(token, process.env.SECRET_KEY);

        console.log(decoded);

        req.user = {
            id: decoded.id,
            role: decoded.role
        };

        next();

    } catch (error) {
        return res.status(401).send({
            success: false,
            msg: "Invalid Token",
            error: error.message
        });
    }
}

function admin(req, res, next) {
    if (req.user.role === 'admin') {
        return next();
    }

    return res.status(403).send({
        success: false,
        msg: "Not authorized"
    });
}

module.exports = { auth, admin };