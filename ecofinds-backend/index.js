// 1. Import required packages
require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');

// 2. Initialize Express app
const app = express();
app.use(cors());
app.use(express.json());

// 3. Create MySQL connection pool
const dbPool = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    acquireTimeout: 60000,
    timeout: 60000,
    reconnect: true
}).promise();
//TEst Database Connection
const testConnection = async () => {
    try {
        console.log('Testing database connection...');
        console.log(`Connecting to: ${process.env.DB_HOST}:${process.env.DB_PORT}`);
        const connection = await dbPool.getConnection();
        console.log('✅ Database connected successfully');
        connection.release();
    } catch (error) {
        console.error('❌ Database connection failed:', error.message);
    }
};

testConnection();

// --- Middleware for Authentication ---
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (token == null) return res.sendStatus(401);
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

// --- API Routes ---
// ... existing User and Product routes ...
app.get('/', (req, res) => res.status(200).json({ message: 'Welcome to the EcoFinds API!' }));
app.post('/api/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) return res.status(400).json({ message: 'Please provide all fields.' });
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);
        await dbPool.query("INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)", [username, email, passwordHash]);
        res.status(201).json({ message: 'User registered successfully!' });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'Email already exists.' });
        console.error(error);
        res.status(500).json({ message: 'Server error.' });
    }
});
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json({ message: 'Please provide email and password.' });
        const [users] = await dbPool.query("SELECT * FROM users WHERE email = ?", [email]);
        if (users.length === 0) return res.status(401).json({ message: 'Invalid credentials.' });
        const user = users[0];
        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) return res.status(401).json({ message: 'Invalid credentials.' });
        const payload = { userId: user.id, email: user.email };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.status(200).json({ message: 'Login successful!', token });
    } catch (error) {
        console.error('Server error during login:', error);
        res.status(500).json({ message: 'An error occurred on the server.' });
    }
});

// --- Profile Routes ---
app.get('/api/profile', authenticateToken, async (req, res) => {
    try {
        const [users] = await dbPool.query("SELECT id, username, email FROM users WHERE id = ?", [req.user.userId]);
        if (users.length === 0) return res.status(404).json({ message: 'User not found.' });
        res.json(users[0]);
    } catch (error) {
        console.error('Error fetching profile:', error);
        res.status(500).json({ message: 'Server error.' });
    }
});
app.put('/api/profile', authenticateToken, async (req, res) => {
    try {
        const { username, email } = req.body;
        if (!username || !email) return res.status(400).json({ message: 'Username and email are required.' });
        await dbPool.query("UPDATE users SET username = ?, email = ? WHERE id = ?", [username, email, req.user.userId]);
        res.status(200).json({ message: 'Profile updated successfully.' });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'This email is already in use.' });
        console.error('Error updating profile:', error);
        res.status(500).json({ message: 'Server error.' });
    }
});

// --- Payment Info Routes ---
app.get('/api/payment-info', authenticateToken, async (req, res) => {
    try {
        const [info] = await dbPool.query("SELECT * FROM userpaymentinfo WHERE user_id = ?", [req.user.userId]);
        res.json(info[0] || {});
    } catch (error) {
        console.error('Error fetching payment info:', error);
        res.status(500).json({ message: 'Server error.' });
    }
});
// New Endpoint to get payment info for a specific seller
app.get('/api/payment-info/:userId', authenticateToken, async (req, res) => {
    try {
        const { userId } = req.params;
        const [info] = await dbPool.query("SELECT * FROM userpaymentinfo WHERE user_id = ?", [userId]);
        res.json(info[0] || {});
    } catch (error) {
        console.error('Error fetching seller payment info:', error);
        res.status(500).json({ message: 'Server error.' });
    }
});
app.put('/api/payment-info', authenticateToken, async (req, res) => {
    try {
        const { account_holder_name, bank_name, account_number, ifsc_code, upi_id } = req.body;
        const sql = `
            INSERT INTO userpaymentinfo (user_id, account_holder_name, bank_name, account_number, ifsc_code, upi_id)
            VALUES (?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE
            account_holder_name = VALUES(account_holder_name), bank_name = VALUES(bank_name),
            account_number = VALUES(account_number), ifsc_code = VALUES(ifsc_code), upi_id = VALUES(upi_id)`;
        await dbPool.query(sql, [req.user.userId, account_holder_name, bank_name, account_number, ifsc_code, upi_id]);
        res.status(200).json({ message: 'Payment information updated successfully.' });
    } catch (error) {
        console.error('Error updating payment info:', error);
        res.status(500).json({ message: 'Server error.' });
    }
});

// --- Product Routes ---
app.post('/api/products', authenticateToken, async (req, res) => {
    try {
        const { title, description, category, price, imageUrl } = req.body;
        if (!title || !category || !price) return res.status(400).json({ message: 'Please provide title, category, and price.' });
        await dbPool.query("INSERT INTO products (seller_id, title, description, category, price, image_url) VALUES (?, ?, ?, ?, ?, ?)", [req.user.userId, title, description, category, price, imageUrl || null]);
        res.status(201).json({ message: 'Product listed successfully!' });
    } catch (error) {
        console.error('Error creating product:', error);
        res.status(500).json({ message: 'Server error.' });
    }
});
app.get('/api/products', async (req, res) => {
    try {
        const { category, search } = req.query;
        let sql = `SELECT p.id, p.title, p.price, p.image_url, u.username AS sellerName FROM products p JOIN users u ON p.seller_id = u.id`;
        const params = [];
        if (category) { sql += " WHERE p.category = ?"; params.push(category); }
        if (search) { sql += category ? " AND" : " WHERE"; sql += " p.title LIKE ?"; params.push(`%${search}%`); }
        sql += " ORDER BY p.created_at DESC";
        const [products] = await dbPool.query(sql, params);
        res.status(200).json(products);
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ message: 'Server error while fetching products.' });
    }
});
app.get('/api/my-products', authenticateToken, async (req, res) => {
    try {
        const [products] = await dbPool.query("SELECT * FROM products WHERE seller_id = ? ORDER BY created_at DESC", [req.user.userId]);
        res.status(200).json(products);
    } catch (error) {
        console.error('Error fetching user products:', error);
        res.status(500).json({ message: 'Server error.' });
    }
});
app.get('/api/products/:id', async (req, res) => {
    try {
        const [products] = await dbPool.query(`SELECT p.*, u.username AS sellerName FROM products p JOIN users u ON p.seller_id = u.id WHERE p.id = ?`, [req.params.id]);
        if (products.length === 0) return res.status(404).json({ message: 'Product not found.' });
        res.status(200).json(products[0]);
    } catch (error) {
        console.error('Error fetching product details:', error);
        res.status(500).json({ message: 'Server error.' });
    }
});
app.put('/api/products/:id', authenticateToken, async (req, res) => {
    try {
        const { title, description, category, price, imageUrl } = req.body;
        const [products] = await dbPool.query("SELECT seller_id FROM products WHERE id = ?", [req.params.id]);
        if (products.length === 0) return res.status(404).json({ message: 'Product not found.' });
        if (products[0].seller_id !== req.user.userId) return res.status(403).json({ message: 'Forbidden: You do not own this product.' });
        await dbPool.query("UPDATE products SET title = ?, description = ?, category = ?, price = ?, image_url = ? WHERE id = ?", [title, description, category, price, imageUrl, req.params.id]);
        res.status(200).json({ message: 'Product updated successfully.' });
    } catch (error) {
        console.error('Error updating product:', error);
        res.status(500).json({ message: 'Server error.' });
    }
});
app.delete('/api/products/:id', authenticateToken, async (req, res) => {
    try {
        const [products] = await dbPool.query("SELECT seller_id FROM products WHERE id = ?", [req.params.id]);
        if (products.length === 0) return res.status(404).json({ message: 'Product not found.' });
        if (products[0].seller_id !== req.user.userId) return res.status(403).json({ message: 'Forbidden: You do not own this product.' });
        await dbPool.query("DELETE FROM products WHERE id = ?", [req.params.id]);
        res.status(200).json({ message: 'Product deleted successfully.' });
    } catch (error) {
        console.error('Error deleting product:', error);
        res.status(500).json({ message: 'Server error.' });
    }
});

// --- cart Routes ---
app.get('/api/cart', authenticateToken, async (req, res) => {
    try {
        // We also need the seller_id to fetch their payment info later
        const sql = `
            SELECT p.id, p.title, p.price, p.image_url, p.seller_id, c.cart_id
            FROM cart c
            JOIN products p ON c.product_id = p.id
            WHERE c.user_id = ?
        `;
        const [cartItems] = await dbPool.query(sql, [req.user.userId]);
        res.status(200).json(cartItems);
    } catch (error) {
        console.error('Error fetching cart:', error);
        res.status(500).json({ message: 'Server error.' });
    }
});
app.post('/api/cart', authenticateToken, async (req, res) => {
    try {
        const { productId } = req.body;
        const [existing] = await dbPool.query("SELECT * FROM cart WHERE user_id = ? AND product_id = ?", [req.user.userId, productId]);
        if (existing.length > 0) return res.status(409).json({ message: 'Item is already in your cart.' });
        await dbPool.query("INSERT INTO cart (user_id, product_id) VALUES (?, ?)", [req.user.userId, productId]);
        res.status(201).json({ message: 'Item added to cart.' });
    } catch (error) {
        console.error('Error adding to cart:', error);
        res.status(500).json({ message: 'Server error.' });
    }
});
app.delete('/api/cart/:cartId', authenticateToken, async (req, res) => {
    try {
        await dbPool.query("DELETE FROM cart WHERE cart_id = ? AND user_id = ?", [req.params.cartId, req.user.userId]);
        res.status(200).json({ message: 'Item removed from cart.' });
    } catch (error) {
        console.error('Error removing from cart:', error);
        res.status(500).json({ message: 'Server error.' });
    }
});

// 4. Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

