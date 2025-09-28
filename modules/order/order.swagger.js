/**
 * @swagger
 * tags:
 *  name: Order
 *  description: Order module and routes
 */
/**

 * @swagger
 * components: 
 *      securitySchemes:
 *          bearerAuth:
 *              type: http
 *              scheme: bearer
 *              bearerFormat: JWT
 *      schemas:
 *          SetCanceled:
 *              type: object
 *              requirerd:
 *                  -   reason
 *              properties:
 *                  reason:
 *                      type: string
 *          
 */

/**
 * @swagger
 * /order/set-packed/{id}:
 *  patch:
 *      summary: set order status to packed
 *      tags:
 *          -   Order
 *      security:
 *          -   bearerAuth: []
 *      parameters:
 *          -   in: path
 *              name: id
 *      responses:
 *          200:
 *              description: "success"
 */

/**
 * @swagger
 * /order/set-in-transit/{id}:
 *  patch:
 *      summary: set order status to in transit
 *      tags:
 *          -   Order
 *      security:
 *          -   bearerAuth: []
 *      parameters:
 *          -   in: path
 *              name: id
 *      responses:
 *          200:
 *              description: "success"
 */

/**
 * @swagger
 * /order/cancel/{id}:
 *  patch:
 *      summary: set order status to canceled
 *      tags:
 *          -   Order
 *      security:
 *          -   bearerAuth: []
 *      requestBody:
 *          content:
 *              application/x-www-form-urlencoded:
 *                  schema:
 *                      $ref: "#/components/schemas/SetCanceled"
 *              application/json:
 *                  schema:
 *                      $ref: "#/components/schemas/SetCanceled" 
 *      parameters:
 *          -   in: path
 *              name: id
 *      responses:
 *          200:
 *              description: "success"
 */

/**
 * @swagger
 * /order/set-delivery/{id}:
 *  patch:
 *      summary: set order status to delivered
 *      tags:
 *          -   Order
 *      security:
 *          -   bearerAuth: []
 *      parameters:
 *          -   in: path
 *              name: id
 *      responses:
 *          200:
 *              description: "success"
 */

/**
 * @swagger
 * /order/:
 *  get:
 *      summary: get my orders
 *      tags:
 *          -   Order
 *      security:
 *          -   bearerAuth: []
 *      parameters:
 *          -   in: query
 *              name: status
 *      responses:
 *          200:
 *              description: "success"
 */

/**
 * @swagger
 * /order/{id}:
 *  get:
 *      summary: get orders by id
 *      tags:
 *          -   Order
 *      security:
 *          -   bearerAuth: []
 *      parameters:
 *          -   in: path
 *              name: id
 *      responses:
 *          200:
 *              description: "success"
 */