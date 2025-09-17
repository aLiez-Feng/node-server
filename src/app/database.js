const mysql = require("mysql2");

// 1、创建连接池
const connectionPool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "qwaszx0.",
  database: "test_hub",
  connectionLimit: 5,
});
// 2、获取当前连接是否成功
connectionPool.getConnection(function (err, connection) {
  // 错误信息处理
  if (err) {
    console.log(`mysql2-获取连接池连接失败！错误信息:\n`, err);
    return;
  }
  // 获取实例尝试连接
  connection.connect((err) => {
    if (err) {
      console.log(`mysql2-尝试连接失败！错误信息:\n`, err);
    } else {
      console.log(`mysql2-连接成功！`);
    }
  });
});

// 3、获取promise 连接池对象
const connection = connectionPool.promise();

module.exports = connection;
