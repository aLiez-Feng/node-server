const app = require("./app");
const { SERVER_PORT } = require("./config/server");

app.listen(SERVER_PORT, () => {
  console.log(`my-koa-server \nPort: ${SERVER_PORT}\n服务启动成功...`);
});
