function calcDamage(attacker, defender, scale, type = "atk") {
  // base dmg: có thể dựa ATK hoặc MP
  let base;
  if (type === "atk") {
    base = attacker.stats.atk * scale;
  } else if (type === "mp") {
    base = (attacker.stats.atk * 0.5 + attacker.stats.mp * 0.5) * scale;
  } else {
    base = attacker.stats.atk * scale;
  }

  // giảm theo DEF
  let reduced = base * (100 / (100 + defender.stats.def));

  // giảm theo Armor (chỉ vật lý)
  if (type === "atk") {
    reduced -= defender.stats.armor * 0.3;
  }

  // random dao động 0.9–1.1
  let randomFactor = 0.9 + Math.random() * 0.2;
  reduced *= randomFactor;

  // chí mạng 10% ×1.5 dmg
  if (Math.random() < 0.1) {
    reduced *= 1.5;
  }

  return Math.max(1, Math.floor(reduced)); // tối thiểu = 1
}

module.exports = { calcDamage };
