import swaggerJSDoc from 'swagger-jsdoc';

const openapiDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Readly API',
    version: '0.1.0',
    description: 'API cho trang web Readly – khám phá, tìm kiếm và mua sách',
  },
  servers: [
    { url: 'http://localhost:4000', description: 'Local' }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
  },
};

const options = {
  definition: openapiDefinition,
  apis: ['src/routes/*.ts'],
};

export const swaggerSpec = swaggerJSDoc(options);
