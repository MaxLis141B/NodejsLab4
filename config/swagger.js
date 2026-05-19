const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Students API',
            version: '1.0.0',
            description: 'CRUD API for Student entity',
        },
        servers: [{ url: '/' }],
    },
    apis: ['./routes/students.js'],
};

const spec = swaggerJsdoc(options);

module.exports = { spec, swaggerUi };
