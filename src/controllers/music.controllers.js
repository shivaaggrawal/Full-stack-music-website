const musicModel = require('../models/music.model');
const albumModel = require('../models/album.model');
const { uploadFile } = require('../services/storage.service');
const jwt = require('jsonwebtoken');

async function createMusic(req, res) {

    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (decoded.role !== 'artist') {
            return res.status(403).json({ message: 'Forbidden: Only artists can upload music' });
        }


        const { title } = req.body;
        const file = req.file;

        if (!file) {
            return res.status(400).json({ message: 'Music file is required' });
        }

        const result = await uploadFile(file.buffer.toString('base64'));

        const music = new musicModel({
            uri: result.url,
            title,
            artist: decoded.id
        });
        await music.save();

        res.status(201).json({
            message: 'Music uploaded successfully',
            music: {
                id: music._id,
                uri: music.uri,
                title: music.title,
                artist: music.artist
            }
        })
    } catch (error) {
        console.error('Error uploading music:', error);
        if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
            return res.status(401).json({ message: 'Invalid token' });
        }
        return res.status(500).json({ message: 'Failed to upload music' });
    }
}

async function createAlbum(req, res) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (decoded.role !== 'artist') {
            return res.status(403).json({ message: 'Forbidden: Only artists can create albums' });
        }

        const { title, musicIds } = req.body;

        const album = new albumModel({
            title,
            artist: decoded.id,
            music: musicIds,
        });
        await album.save();
        res.status(201).json({
            message: 'Album created successfully',
            album: {
                id: album._id,
                title: album.title,
                artist: album.artist,
                music: album.music
            }
        });
    }catch (error) {
        console.error('Error creating album:', error);
        if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
            return res.status(401).json({ message: 'Invalid token' });
        }
        return res.status(500).json({ message: 'Failed to create album' });
    }
}

module.exports = {
    createMusic,
    createAlbum
}