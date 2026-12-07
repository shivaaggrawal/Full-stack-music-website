const musicModel = require('../models/music.model');
const albumModel = require('../models/album.model');
const { uploadFile } = require('../services/storage.service');
const jwt = require('jsonwebtoken');

async function createMusic(req, res) {
        const { title } = req.body;
        const file = req.file;

        if (!file) {
            return res.status(400).json({ message: 'Music file is required' });
        }

        const result = await uploadFile(file.buffer.toString('base64'));

        const music = new musicModel({
            uri: result.url,
            title,
            artist: req.user.id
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
        });
}

async function createAlbum(req, res) {
        const { title, musicIds } = req.body;

        const album = new albumModel({
            title,
            artist: req.user.id,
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
}

module.exports = {
    createMusic,
    createAlbum
}