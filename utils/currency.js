const { loadUsers, saveUsers } = require("./storage");

function getToday() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(now.getDate()).padStart(2, "0")}`;
}
function getYesterday() {
  const now = new Date();
  now.setDate(now.getDate() - 1);
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(now.getDate()).padStart(2, "0")}`;
}

const realmMultiplier = {
  "Luyện Khí": 1.0,
  "Trúc Cơ": 1.1,
  "Kết Đan": 1.2,
  "Nguyên Anh": 1.3,
  "Hóa Thần": 1.4,
  "Hợp Thể": 1.5,
  "Độ Kiếp": 1.6,
  "Đại Thừa": 1.7,
  "Tán Tiên": 1.8,
  "Chân Tiên": 1.9,
  "Địa Tiên": 2.0,
  "Thiên Tiên": 2.1,
  "Kim Tiên": 2.2,
  "Tiên Quân": 2.3,
  "Tiên Vương": 2.4,
  "Tiên Hoàng": 2.5,
  "Tiên Đế": 3.0,
};

function earnDaily(userId) {
  const users = loadUsers();
  let u = users[userId];
  if (!u) return { success: false, msg: "❌ Bạn chưa có nhân vật!" };

  const today = getToday();
  const yesterday = getYesterday();
  if (!u.daily) u.daily = { last: null, streak: 0 };

  if (u.daily.last === today)
    return { success: false, msg: "❌ Đã nhận hôm nay rồi!" };

  if (u.daily.last === yesterday) u.daily.streak++;
  else u.daily.streak = 1;

  let reward = 100 + (u.daily.streak - 1) * 5;
  reward = Math.round(reward * (realmMultiplier[u.realm] || 1));

  u.currency += reward;
  u.daily.last = today;

  users[userId] = u;
  saveUsers(users);
  return {
    success: true,
    reward,
    streak: u.daily.streak,
    total: u.currency,
    realm: u.realm,
  };
}

function earnFromChat(userId) {
  const users = loadUsers();
  let u = users[userId];
  if (!u) return;

  const today = getToday();
  if (!u.currencyDaily) u.currencyDaily = { last: today, earned: 0 };
  if (u.currencyDaily.last !== today) {
    u.currencyDaily.last = today;
    u.currencyDaily.earned = 0;
  }
  if (u.currencyDaily.earned >= 1000) return false;

  u.currency += 1;
  u.currencyDaily.earned++;
  users[userId] = u;
  saveUsers(users);
  return true;
}

module.exports = { earnDaily, earnFromChat };
