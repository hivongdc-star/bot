const { loadUsers, saveUsers } = require("./storage");
const realms = require("./realms");
const elements = require("./elements");

function addXp(userId, amount) {
  const users = loadUsers();
  let u = users[userId];
  if (!u) return;

  u.exp += amount;
  let needed = Math.round(100 * Math.pow(1.1, u.level - 1));

  if (u.exp >= needed) {
    u.exp = 0;
    u.level++;

    if (u.level > 10) {
      u.level = 1;
      let idx = realms.indexOf(u.realm);
      if (idx < realms.length - 1) {
        u.realm = realms[idx + 1];
      }
    }

    if (elements[u.element]) {
      for (let key in elements[u.element]) {
        u.stats[key] = (u.stats[key] || 0) + elements[u.element][key];
      }
    }
  }

  users[userId] = u;
  saveUsers(users);
}

module.exports = { addXp };
