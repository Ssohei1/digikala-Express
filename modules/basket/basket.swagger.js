/**
 * @swagger
 * tags:
 *  name: Basket
 *  description: Basket module and routes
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
 *          AddToBasket:
 *              type: object
 *              requirerd:
 *                  -   productId
 *                  -   colorId
 *                  -   sizeId
 *              properties:
 *                  productId:
 *                      type: number
 *                  colorId:
 *                      type: number
 *                  sizeId:
 *                      type: number
 */

/**
 * @swagger
 * /basket/add:
 *  post:
 *      summary: add products to basket
 *      tags:
 *          -   Basket
 *      security:
 *          -   bearerAuth: []
 *      requestBody:
 *          content:
 *              application/x-www-form-urlencoded:
 *                  schema:
 *                      $ref: "#/components/schemas/AddToBasket"
 *              application/json:
 *                  schema:
 *                      $ref: "#/components/schemas/AddToBasket" 
 *      responses:
 *          200:
 *              description: "success"
 */
/**
 * @swagger
 * /basket/:
 *  get:
 *      summary: get products from basket
 *      tags:
 *          -   Basket
 *      security:
 *          -   bearerAuth: []
 *      responses:
 *          200:
 *              description: "success"
 */