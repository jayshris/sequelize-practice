const express = require('express');

const sequelize = require('./config/database');
const Student = require('./models/Student');

const app = express();

app.use(express.json());

async function startServer() {
    try {

        // Test database connection
        await sequelize.authenticate();

        console.log('MySQL database connected successfully!');

        // Create table
        await sequelize.sync();

        console.log('Students table created successfully!');

        app.listen(3000, () => {
            console.log('Server running on port 3000');
        });

    } catch (error) {

        console.error('Unable to connect to database:', error);

    }
}

startServer();