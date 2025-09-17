const KoaRouter = require("@koa/router");
const userController = require("../controllers/user.controller");

// 创建路由对象
const userRoute = new KoaRouter({ prefix: "/users" });

// 用户注册接口
userRoute.post("/register", userController.create);

module.exports = userRoute;