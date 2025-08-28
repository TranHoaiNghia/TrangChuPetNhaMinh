import config from './config.js';

const lines = [
  "Sen: Milo nhà mình dạo này hay gãi tai, có sao không AI?",
  "AI: AI đã kiểm tra Sổ y bạ và thấy Milo chưa được tẩy giun trong 4 tháng qua.",
  "AI: Việc gãi tai có thể liên quan đến ve rận. Bạn nên kiểm tra và tham khảo sản phẩm X trên Pet Shop nhé!"
];

export function initTypingEffect() {
  const typingEl = document.getElementById('typing');
  let lineIndex = 0;
  let charIndex = 0;
  
  function type() {
    if (lineIndex < lines.length) {
      if (charIndex < lines[lineIndex].length) {
        typingEl.innerHTML += lines[lineIndex][charIndex];
        charIndex++;
        setTimeout(type, config.typingSpeed);
      } else {
        typingEl.innerHTML += "<br><br>";
        lineIndex++;
        charIndex = 0;
        setTimeout(type, config.typingPause);
      }
    }
  }
  
  type();
}
