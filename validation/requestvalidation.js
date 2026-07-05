const {z} = require('zod');
const signupSchema = z.object({
    firstName: z.string().min(3, "First name must be at least 3 characters long"),
    lastName: z.string().optional(),
    email: z.string().email("Please provide a valid email address"),
    password: z.string().min(8, "Password must be at least 8 characters long")
});
const loginSchema = z.object({
    email: z.string().email("Please provide a valid email address"),
    password: z.string().min(8, "Password must be at least 8 characters long")
});

const shortenSchema = z.object({
    url:z.string().url("Please provide a valid URL"),
    shortCode:z.string().optional()
})
module.exports = {signupSchema, loginSchema, shortenSchema};