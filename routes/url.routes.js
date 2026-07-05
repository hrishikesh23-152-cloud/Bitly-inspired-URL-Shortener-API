const express = require('express');
const router = express.Router();
const {shortenSchema} = require('../validation/requestvalidation');
const {nanoid} = require('nanoid');
const db = require('../db/index');
const {urlsTable} = require('../model/schema');
const {ensureUser} = require('../middleware/ensure.user');
const {createShortUrl} = require('../services/url.service');
const {eq} = require('drizzle-orm');

router.post('/shorten', ensureUser, async (req, res) => {
    try {
        const validation = await shortenSchema.safeParseAsync(req.body);

        if (!validation.success) {
            return res.status(400).json({ message: validation.error.format() });
        }
        const {url, shortCode} = validation.data;
        const code = shortCode || nanoid(8);
        const urls = await createShortUrl({ code, url, userId: req.user.id });
        return res.status(201).json({ message: "URL shortened successfully", data: urls });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
});

router.get('/codes', ensureUser, async (req, res) => {
    try {
        const [urls] = await db
            .select()
            .from(urlsTable)
            .where(eq(urlsTable.user_Id, req.user.id));
        return res.status(200).json({ data: urls });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
});

router.get('/:code', async (req, res) => {
    try {
        const { code } = req.params;
        const [url] = await db.select({
            url: urlsTable.url
        })
            .from(urlsTable)
            .where(eq(urlsTable.code, code));
        if (!url) {
            return res.status(404).json({ message: "URL not found" });
        }
        return res.status(200).redirect(url.url);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
});

router.delete('/:id', ensureUser, async (req, res) => {
    try {
        const id = req.params.id;
        await db
            .delete(urlsTable)
            .where(and(eq(urlsTable.id, id), eq(urlsTable.user_Id, req.user.id)));
        return res.status(200).json({ message: "Deleted successfully" });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
});

module.exports = router;