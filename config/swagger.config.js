const swaggerJsDoc = require("swagger-jsdoc")
const swaggerUi = require("swagger-ui-express")
function swaggerConfig(app) {
    const swaggerDocument = swaggerJsDoc({
        swaggerDefinition: {
            openapi: "3.1.0",
            info: {
                title: "digikala-backend",
                description: "develop with nodejs ,expressjs and sequelize",
                version: "1.0.0"
            }
        },
        apis: [process.cwd() + '/modules/**/*.swagger.js']
    })
    const swagger = swaggerUi.setup(swaggerDocument, {
        swaggerOptions: {
            persistAuthorization: true
        }
    })
    app.use("/swagger", swaggerUi.serve, swagger)
}
module.exports = swaggerConfig