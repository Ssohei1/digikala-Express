/**
 * @swagger
 * tags:
 *  name: Payment
 *  description: Payment module and routes
 */
/**
 * @swagger
 * components: 
 *      securitySchemes:
 *          bearerAuth:
 *              type: http
 *              scheme: bearer
 *              bearerFormat: JWT
 */

/**
 * @swagger
 * /payment/:
 *  post:
 *      summary: pay
 *      security:
 *          -   bearerAuth: []
 *      tags:
 *          -   Payment
 *      responses:
 *          200:
 *              description: "success"
 */