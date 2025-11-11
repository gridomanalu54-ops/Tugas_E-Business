const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const JSON_PLACEHOLDER_URL = 'https://jsonplaceholder.typicode.com/users';

// Middleware
app.use(cors());
app.use(express.json());

// CREATE - Add new user
app.post('/users', async (req, res) => {
    try {
        const { name, email, phone, website, company } = req.body;

        // Validasi input
        if (!name || !email) {
            return res.status(400).json({
                error: 'Name and email are required'
            });
        }

        // Data user baru
        const newUser = {
            name,
            email,
            phone: phone || '',
            website: website || '',
            company: company || {}
        };

        // Mengirim request ke JSONPlaceholder
        const response = await axios.post(JSON_PLACEHOLDER_URL, newUser);

        // Karena JSONPlaceholder hanya simulasi, kita tambahkan ID dari response
        const createdUser = {
            id: response.data.id, // JSONPlaceholder akan mengembalikan ID baru
            ...newUser
        };

        res.status(201).json({
            message: 'User created successfully',
            user: createdUser
        });

    } catch (error) {
        console.error('Error creating user:', error.message);
        res.status(500).json({
            error: 'Failed to create user',
            details: error.message
        });
    }
});

// DELETE - Delete user by ID
app.delete('/users/:id', async (req, res) => {
    try {
        const userId = parseInt(req.params.id);

        // Validasi ID
        if (isNaN(userId) || userId <= 0) {
            return res.status(400).json({
                error: 'Invalid user ID'
            });
        }

        // Mengirim DELETE request ke JSONPlaceholder
        await axios.delete(`${JSON_PLACEHOLDER_URL}/${userId}`);

        res.status(200).json({
            message: `User with ID ${userId} deleted successfully`,
            deletedUserId: userId
        });

    } catch (error) {
        console.error('Error deleting user:', error.message);
        
        // Handle different types of errors
        if (error.response && error.response.status === 404) {
            return res.status(404).json({
                error: 'User not found'
            });
        }

        res.status(500).json({
            error: 'Failed to delete user',
            details: error.message
        });
    }
});

// GET all users (untuk testing)
app.get('/users', async (req, res) => {
    try {
        const response = await axios.get(JSON_PLACEHOLDER_URL);
        res.json(response.data);
    } catch (error) {
        res.status(500).json({
            error: 'Failed to fetch users'
        });
    }
});

// GET user by ID (untuk testing)
app.get('/users/:id', async (req, res) => {
    try {
        const userId = req.params.id;
        const response = await axios.get(`${JSON_PLACEHOLDER_URL}/${userId}`);
        res.json(response.data);
    } catch (error) {
        if (error.response && error.response.status === 404) {
            return res.status(404).json({
                error: 'User not found'
            });
        }
        res.status(500).json({
            error: 'Failed to fetch user'
        });
    }
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'User Management API',
        endpoints: {
            'GET /users': 'Get all users',
            'GET /users/:id': 'Get user by ID',
            'POST /users': 'Create new user',
            'DELETE /users/:id': 'Delete user by ID'
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`API available at: http://localhost:${PORT}`);
});