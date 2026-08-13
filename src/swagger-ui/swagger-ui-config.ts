import { Application, Request, Response } from 'express'
import swaggerJsdoc from 'swagger-jsdoc'
import swaggerUi from 'swagger-ui-express'

const options = {
    definition: {
        openapi: '3.0.0',

        info: {
            title: 'PlanTogether Server',
            description: "API endpoints for plantogther documented on swagger",
            contact: {
                name: "Sakib Fakir",
                email: "sakibfakir749@gmail.com",
                url: "https://github.com/SakibFakir69/Plan-Together-server"
            },
            version: '1.0.0',
        },

        servers: [
            {
                url: "http://localhost:5000/",
                description: "Local server"
            },
            {
                url: "<your live url here>",
                description: "Live server"
            },
        ],

        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
            schemas: {
                User: {
                    type: "object",
                    properties: {
                        id: { type: "string", example: "65f1c2e8b4f1a2c3d4e5f6a7" },
                        email: { type: "string", example: "user@example.com" },
                        
                    },
                },
                Workspace: {
                    type: "object",
                    properties: {
                        id: { type: "string", example: "65f1c2e8b4f1a2c3d4e5f6a8" },
                        name: { type: "string", example: "Family Trip Planning" },
                        type: { type: "string", enum: ["family", "student"], example: "family" },
                    },
                },
                Task: {
                    type: "object",
                    properties: {
                        id: { type: "string", example: "65f1c2e8b4f1a2c3d4e5f6a9" },
                        title: { type: "string", example: "Book flights" },
                        status: { type: "string", enum: ["pending", "done"], example: "pending" },
                        updatedAt: { type: "string", format: "date-time" },
                    },
                },
                ErrorResponse: {
                    type: "object",
                    properties: {
                        success: { type: "boolean", example: false },
                        message: { type: "string", example: "Something went wrong" },
                    },
                },
            },
        },
    },

    apis: ['./src/modules/**/*.ts'],
}

const swaggerSpec = swaggerJsdoc(options)

function swaggerDocs(app: Application) {
    // Swagger Page
    app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))
    // Documentation in JSON format
    app.get('/docs.json', (req: Request, res: Response) => {
        res.setHeader('Content-Type', 'application/json')
        res.send(swaggerSpec)
    })
}

export default swaggerDocs