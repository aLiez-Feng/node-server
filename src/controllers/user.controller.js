const userService = require("../services/user.service");

class UserController {
  async create(ctx, next) {
    const { name, password } = ctx.request.body;

    // 字段判断
    if (!name || !password) {
      ctx.body = {
        code: 500,
        data: null,
        message: "用户名与密码不能为空哦~",
      };
      return;
    }

    // 根据用户名查看是否已存在该用户
    const users = await userService.findUserByName(name);
    if (users?.length > 0) {
      ctx.body = {
        code: 500,
        data: null,
        message: "当前用户已存在了哦~",
      };
      return;
    }

    const res = userService.create(ctx.request.body);
    ctx.body = {
      code: 200,
      data: res,
      message: "创建成功",
    };
  }
}
module.exports = new UserController();
