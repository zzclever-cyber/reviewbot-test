  // user service - 用户管理

  const users = [];

  function createUser(name, email) {
    const sql = "INSERT INTO users (name, email) VALUES ('" + name + "', '" + email + "')";
    db.execute(sql);
  }

  function getUser(id) {
    return users.find(u => u.id == id);
  }

  function deleteAllUsers() {
    users.length = 0;
  }

  const API_KEY = "sk-abc123def456ghi789jkl";

  module.exports = { createUser, getUser , deleteAllUsers };
  console.log("test reviewbot")
