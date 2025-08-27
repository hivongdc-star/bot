const { loadUsers } = require("./dispatcher");
const { skills } = require("./skills");

let duelStates = {}; // { duelId: state }

function startDuel(p1, p2) {
  const duelId = `${p1}-${p2}`;
  duelStates[duelId] = createBattleState(p1, p2);
  return duelId;
}

function getDuel(userId) {
  return Object.values(duelStates).find(
    (state) => state && userId in state.players
  );
}

function endDuel(duelId) {
  delete duelStates[duelId];
}

function createBattleState(p1, p2) {
  const users = loadUsers();
  return {
    id: `${p1}-${p2}`,
    players: {
      [p1]: {
        id: p1,
        name: users[p1].name,
        element: users[p1].element,
        stats: users[p1].stats,
        hp: users[p1].stats.hp,
        mp: users[p1].stats.mp,
        rage: users[p1].stats.rage,
      },
      [p2]: {
        id: p2,
        name: users[p2].name,
        element: users[p2].element,
        stats: users[p2].stats,
        hp: users[p2].stats.hp,
        mp: users[p2].stats.mp,
        rage: users[p2].stats.rage,
      },
    },
    turn: p1, // lượt đầu
  };
}

function applySkill(state, attackerId, defenderId, skillIdx) {
  const atk = state.players[attackerId];
  const def = state.players[defenderId];
  const skillSet = skills[atk.element] || skills["Kim"];
  const skill = skillSet[skillIdx];

  if (!skill) return { error: "❌ Skill không hợp lệ." };
  if (atk.mp < skill.cost) return { error: "❌ Không đủ MP." };
  if (skill.ultimate && atk.rage < 100)
    return { error: "❌ Cần đủ 100 Nộ để dùng chiêu này." };

  // trừ tài nguyên
  atk.mp -= skill.cost;
  atk.rage += skill.rage;

  // dmg
  const dmg = Math.round(atk.stats.atk * skill.scale);
  def.hp -= dmg;

  let result = `💥 ${atk.name} dùng **${skill.name}** gây **${dmg}** sát thương lên ${def.name}!`;

  if (def.hp <= 0) {
    result += `\n🏆 ${atk.name} đã chiến thắng!`;
    state.finished = true;
  } else {
    state.turn = defenderId; // đổi lượt
  }

  return { result, state };
}

module.exports = { startDuel, getDuel, endDuel, applySkill };
