const express = require('express');
const db = require('../db/index');
const { usersTable } = require('../model/schema');
const app = express();
const router = express.Router();
const { signupSchema, loginSchema } = require('../validation/requestvalidation');
const { hashPassword } = require('../utils/hashPassword');
const { getUserByEmail } = require('../services/user.services');
const { generateToken } = require('../utils/token');

router.post('/register', async (req, res) => {
    try {
        const validation = await signupSchema.safeParseAsync(req.body);

        if (!validation.success) {
            return res.status(400).json({ message: validation.error.format() });
        }
        const { firstName, lastName, email, password } = validation.data;
        const { exists } = await getUserByEmail(email);
        if (exists) {
            return res.status(400).json({ message: "User already exists" });
        }
        const { salt, hashedPassword } = hashPassword(password);
        const [user] = await db
            .insert(usersTable)
            .values({
                firstName,
                lastName,
                email,
                password: hashedPassword,
                salt
            })
            .returning({
                id: usersTable.id,
            });
        return res.status(201).json({ message: `User with id:${user.id} created successfully` });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
});

router.post('/login', async (req, res) => {
    try {
        const validation = await loginSchema.safeParseAsync(req.body);

        if (!validation.success) {
            return res.status(400).json({ message: validation.error.format() });
        }
        const { email, password } = validation.data;
        const { user } = await getUserByEmail(email);
        if (!user) {
            return res.status(400).json({ message: "User does not exist" });
        }
        const { hashedPassword } = hashPassword(password, user.salt);
        if (hashedPassword !== user.password) {
            return res.status(400).json({ message: "Invalid password" });
        }
        const payload = {
            id: user.id,
            email: user.email
        };
        const token = await generateToken(payload);
        return res.status(200).json({ message: "Login successful", token });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
});

module.exports = router;