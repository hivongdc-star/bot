const fs = require("fs");
const path = require("path");

const userFile = path.join(__dirname, "../data/users.json");

function loadUsers() {
  if (!fs.existsSync(userFile)) return {};
  try {
    return JSON.parse(fs.readFileSync(userFile, "utf8"));
  } catch {
    return {};
  }
}

function saveUsers(users) {
  fs.writeFileSync(userFile, JSON.stringify(users, null, 2));
}

module.exports = { loadUsers, saveUsers };
