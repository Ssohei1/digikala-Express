/**
 * @swagger
 * tags:
 *  name: Auth
 *  description: Auth module and routes
 */

/**
 * @swagger
 * components:
 *      schemas:
 *          SendOtp:
 *              type: object
 *              requirerd:
 *                  -   mobile
 *              properties:
 *                  mobile:
 *                      type: string
 *          CheckOtp:
 *              type: object
 *              requirerd:
 *                  -   mobile
 *                  -   code
 *              properties:
 *                  mobile:
 *                      type: string  
 *                  code:
 *                      type: string
 *          RefreshToken:
 *              type: object
 *              requirerd:
 *                  -   refreshToken
 *              properties:
 *                  refreshToken:
 *                      type: string 
 */

/**
 * @swagger
 * /auth/send-otp:
 *  post:
 *      summary: login with otp
 *      tags:
 *          -   Auth
 *      requestBody:
 *          content:
 *              application/x-www-form-urlencoded:
 *                  schema:
 *                      $ref: "#/components/schemas/SendOtp"
 *              application/json:
 *                  schema:
 *                      $ref: "#/components/schemas/SendOtp" 
 *      responses:
 *          200:
 *              description: "success"
 */
/**
 * @swagger
 * /auth/check-otp:
 *  post:
 *      summary: check otp code for login
 *      tags:
 *          -   Auth
 *      requestBody:
 *          content:
 *              application/x-www-form-urlencoded:
 *                  schema:
 *                      $ref: "#/components/schemas/CheckOtp"
 *              application/json:
 *                  schema:
 *                      $ref: "#/components/schemas/CheckOtp" 
 *      responses:
 *          200:
 *              description: "success"
 */
/**
 * @swagger
 * /auth/refresh-token:
 *  post:
 *      summary: verify refresh token
 *      tags:
 *          -   Auth
 *      requestBody:
 *          content:
 *              application/x-www-form-urlencoded:
 *                  schema:
 *                      $ref: "#/components/schemas/RefreshToken"
 *              application/json:
 *                  schema:
 *                      $ref: "#/components/schemas/RefreshToken" 
 *      responses:
 *          200:
 *              description: "success"
 */
/**
 * @swagger
 * /auth/check-login:
 *  get:
 *      summary: check login
 *      tags:
 *          -   Auth
 *      security:
 *          -   bearerAuth: []
 *      responses:
 *          200:
 *              description: "success"
 */