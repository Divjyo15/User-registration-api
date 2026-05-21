const { body, validationResult } = require('express-validator');

const Validator = [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Invalid email"),
    body("phone").isMobilePhone('en-IN').withMessage("Invalid phone number"),

    (req, res, next) => {
        const results = validationResult(req);
        if (!results.isEmpty()) return res.status(400).json({ error: results.array() });
        next();
    }
];

module.exports = Validator;