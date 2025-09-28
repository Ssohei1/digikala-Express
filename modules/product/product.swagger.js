/**
 * @swagger
 * tags:
 *  name: Product
 *  description: Product module and routes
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
 *          CreateProduct:
 *              type: object
 *              requirerd:
 *                  -   title
 *                  -   description
 *                  -   price
 *                  -   count
 *                  -   type
 *                  -   colors
 *                  -   sizes
 *                  -   discount
 *                  -   active_discount
 *                  -   details
 *              properties:
 *                  title:
 *                      type: string 
 *                  description:
 *                      type: string 
 *                  price:
 *                      type: number 
 *                  count:
 *                      type: number 
 *                  type:
 *                      type: string 
 *                  colors:
 *                      type: string 
 *                  sizes:
 *                      type: string 
 *                  discount:
 *                      type: number 
 *                  active_discount:
 *                      type: boolean 
 *                  details:
 *                      type: string  
 */


/**
 * @swagger
 * /product/:
 *  post:
 *      summary: create product
 *      tags:
 *          -   Product
 *      security:
 *          -   bearerAuth: []
 *      requestBody:
 *          content:
 *              application/x-www-form-urlencoded:
 *                  schema:
 *                      $ref: "#/components/schemas/CreateProduct"
 *              application/json:
 *                  schema:
 *                      $ref: "#/components/schemas/CreateProduct" 
 *      responses:
 *          200:
 *              description: "success"
 */

/**
 * @swagger
 * /product/:
 *  get:
 *      summary: get all products
 *      tags:
 *          -   Product
 *      security:
 *          -   bearerAuth: []
 *      responses:
 *          200:
 *              description: "success"
 */
/**
 * @swagger
 * /product/{id}:
 *  get:
 *      summary: get all products
 *      tags:
 *          -   Product
 *      security:
 *          -   bearerAuth: []
 *      parameters:
 *          -   in: path
 *              name: id
 *      responses:
 *          200:
 *              description: "success"
 */