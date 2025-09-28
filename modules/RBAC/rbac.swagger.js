/**
 * @swagger
 * tags:
 *  name: Rbac
 *  description: Rbac module and routes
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
 *          CreateRole:
 *              type: object
 *              requirerd:
 *                  -   title
 *                  -   description
 *              properties:
 *                  title:
 *                      type: string  
 *                  description:
 *                      type: string
 *          CreatePermission:
 *              type: object
 *              requirerd:
 *                  -   title
 *                  -   description
 *              properties:
 *                  title:
 *                      type: string  
 *                  description:
 *                      type: string
 *          AssignPermissionToRole:
 *              type: object
 *              requirerd:
 *                  -   roleId
 *                  -   permissions
 *              properties:
 *                  roleId:
 *                      type: number  
 *                  permissions:
 *                      type: array
 *                      items:
 *                          type: number
 * 
 */

/**
 * @swagger
 * /rbac/role:
 *  post:
 *      summary: create role for rbac
 *      tags:
 *          -   Rbac
 *      security:
 *          -   bearerAuth: []
 *      requestBody:
 *          content:
 *              application/x-www-form-urlencoded:
 *                  schema:
 *                      $ref: "#/components/schemas/CreateRole"
 *              application/json:
 *                  schema:
 *                      $ref: "#/components/schemas/CreateRole" 
 *      responses:
 *          200:
 *              description: "success"
 */
/**
 * @swagger
 * /rbac/permission:
 *  post:
 *      summary: create permission for rbac
 *      tags:
 *          -   Rbac
 *      security:
 *          -   bearerAuth: []
 *      requestBody:
 *          content:
 *              application/x-www-form-urlencoded:
 *                  schema:
 *                      $ref: "#/components/schemas/CreatePermission"
 *              application/json:
 *                  schema:
 *                      $ref: "#/components/schemas/CreatePermission" 
 *      responses:
 *          200:
 *              description: "success"
 */
/**
 * @swagger
 * /rbac/add-permission-to-role:
 *  post:
 *      summary: assign permission to role
 *      tags:
 *          -   Rbac
 *      security:
 *          -   bearerAuth: []
 *      requestBody:
 *          content:
 *              application/x-www-form-urlencoded:
 *                  schema:
 *                      $ref: "#/components/schemas/AssignPermissionToRole"
 *              application/json:
 *                  schema:
 *                      $ref: "#/components/schemas/AssignPermissionToRole" 
 *      responses:
 *          200:
 *              description: "success"
 */