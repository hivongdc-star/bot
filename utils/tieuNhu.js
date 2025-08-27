const replies = [
  "😏 Ngươi còn yếu lắm, cố gắng thêm đi.",
  "🙄 Hừ, cũng tạm gọi là có tiềm năng.",
  "😌 Đừng nghĩ chỉ vài điểm kinh nghiệm đã khiến ngươi mạnh hơn.",
  "🤨 Ngươi còn xa mới sánh được với ta.",
  "😶 Vô vị.",
  "🥱 Ngươi làm ta buồn ngủ.",
  "😒 Không tệ... nhưng cũng chẳng có gì đáng nói.",
  "😈 Cố mà đừng chết yểu.",
  "👀 Ta vẫn dõi theo bước chân ngươi.",
  "🔥 Một tia lửa yếu ớt cũng có thể bùng lên, liệu ngươi có đủ không?",
  "💧 Sự kiên nhẫn như giọt nước, ngươi có kiên nhẫn không?",
  "🌿 Gió thổi, cây rung, tâm ngươi có loạn?",
  "🪨 Vững chắc như núi, đó mới là tu luyện.",
  "⚡ Chớp lóe rồi tắt, đừng để đời ngươi như vậy.",
  "🌙 Đêm dài, ngươi có chịu được cô tịch?",
  "🌞 Ánh sáng sẽ đến với kẻ kiên trì.",
  "🔮 Ngươi còn chưa thấy một phần vạn sức mạnh thật sự.",
  "🦋 Mộng tưởng thì đẹp, hiện thực thì tàn khốc.",
  "🍂 Rụng lá rồi lại nở hoa, hãy tu luyện như thế.",
  "🕊️ Ngươi muốn tự do, nhưng gông xiềng của cảnh giới còn nặng lắm.",
];

function randomReply() {
  return replies[Math.floor(Math.random() * replies.length)];
}

module.exports = { randomReply };
