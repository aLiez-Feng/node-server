const Koa = require("koa");
const userRoute = require("../router/user.router");
const bodyParser = require("koa-bodyparser")

const app = new Koa();

app.use(bodyParser())
app.use(userRoute.routes())
app.use(userRoute.allowedMethods())

module.exports = app;