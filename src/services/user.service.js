const connection = require("../app/database.js");

class UserService {
  async create(userInfo) {
    /*
     CREATE TABLE  IF NOT EXISTS `user` (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(30) NOT NULL UNIQUE,
        password VARCHAR(50) NOT NULL,
        createTime TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updateTime TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      );
     */

    // 1、获取用户
    const { name, password } = userInfo;

    // 2、拼接sql
    const statement = "INSERT INTO `user` (name, password) VALUES (?, ?);";

    // 3、执行sql
    const [result] = await connection.execute(statement, [name, password]);
    return result;
  }

  async findUserByName(name) {
    const statement = "SELECT * FROM `user` WHERE name = ?";
    const [values] = await connection.execute(statement, [name]);
    return values;
  }
}

module.exports = new UserService();
