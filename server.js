const express = require('express');
const { db, Music } = require('./database/setup');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());


async function testConnection() {
    try {
        await db.authenticate();
        console.log('Connection to database established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);  
    }
}

testConnection();

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});



app.get('/api/music', async (req, res) => {
    try {
        const music = await Music.findAll();
        res.json(music);
    } catch (error) {
        console.error('Error fetching music:', error);
        res.status(500).json({ error: 'Failed to fetch music '});
    }
});

app.get('/api/music/:id', async (req, res) => {
    try {
        const music = await
        Music.findByPk(req.params.id);

        if(!music) {
            return res.status(404).json({ error: 'Music not found' });
        }
        res.json(music);
    } catch (error) {
        console.error('Error fetching music:', error);
        res.status(500).json({ error: 'Failed to fetch music' });
    }
});

app.post('/api/music', async (req, res) => {
    try {
        const { songTitle, artistName, albumName, genre, duration, releaseYear } = req.body;
        const newMusic = await Music.create({
            songTitle,
            artistName,
            albumName, 
            genre,
            duration,
            releaseYear
        });
        res.status(201).json(newMusic);
    } catch (error) {
        console.error('Error creating music:', error);
        res.status(500).json({ error: 'Failed to create music' });
    }
});

app.put('/api/music/:id', async (req, res) => {
    try {
        const { songTitle, artistName, albumName, genre, duration, releaseYear } = req.body;
        const [updatedRowsCount] = await Music.update(
            { songTitle, artistName, albumName, genre, duration, releaseYear },
            { where: { trackId: req.params.id } }
        );

        if (updatedRowsCount === 0) {
            return res.status(404).json({ error: 'Music not found' });
        }

        const updatedMusic = await Music.findByPk(req.params.id);
            res.json(updatedMusic);
    } catch (error) {
        console.error('Error updating Music:', error);
        res.status(500).json({ error: 'Failed to update music' });
    }
});

app.delete('/api/music/:id', async (req, res) => {
    try {
        const deletedRowsCount = await Music.destroy({
            where: { trackId: req.params.id }
        });

        if (deletedRowsCount === 0) {
            return res.status(404).json({ error: 'Music not found' });
        }
        res.json({ message: 'Music deleted successfully' });
    } catch (error) {
        console.error('Error deleting music', error);
        res.status(500).json({ error: 'Failed to delete music' });
    }
});