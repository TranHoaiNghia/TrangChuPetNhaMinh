// Hero mockup auto change
let screens = document.querySelectorAll('.screen');
let index = 0;
setInterval(()=>{
  screens[index].classList.remove('active');
  index = (index+1)%screens.length;
  screens[index].classList.add('active');
},3000);

// Tabs
const tabs = document.querySelectorAll('.tab');
const tabImg = document.getElementById('tab-img');
const tabText = document.getElementById('tab-text');
const tabData = {
  1: {img:"https://via.placeholder.com/220x440/4ecdc4/ffffff?text=Mạng+Xã+hội",title:"Kết nối và chia sẻ",desc:"Kết nối cộng đồng Sen lớn nhất, chia sẻ hành trình cùng thú cưng."},
  2: {img:"https://via.placeholder.com/220x440/ff6b6b/ffffff?text=Sổ+Y+bạ",title:"Quản lý Sức khỏe",desc:"Theo dõi hồ sơ y tế, nhận nhắc nhở tiêm phòng và chăm sóc định kỳ."},
  3: {img:"https://via.placeholder.com/220x440/f7b42c/ffffff?text=Pet+Shop",title:"Mua sắm tiện lợi",desc:"Khám phá hàng ngàn sản phẩm chính hãng phù hợp cho boss của bạn."}
};
tabs.forEach(tab=>{
  tab.addEventListener('click',()=>{
    tabs.forEach(t=>t.classList.remove('active'));
    tab.classList.add('active');
    let d = tabData[tab.dataset.tab];
    tabImg.src = d.img;
    tabText.innerHTML = `<h3>${d.title}</h3><p>${d.desc}</p>`;
  });
});

// Typing effect
const typingEl = document.getElementById('typing');
const lines = [
  "Sen: Milo nhà mình dạo này hay gãi tai, có sao không AI?",
  "AI: AI đã kiểm tra Sổ y bạ và thấy Milo chưa được tẩy giun trong 4 tháng qua.",
  "AI: Việc gãi tai có thể liên quan đến ve rận. Bạn nên kiểm tra và tham khảo sản phẩm X trên Pet Shop nhé!"
];
let l=0, c=0;
function type(){
  if(l<lines.length){
    if(c<lines[l].length){
      typingEl.innerHTML += lines[l][c];
      c++;
      setTimeout(type,50);
    } else {
      typingEl.innerHTML += "<br><br>";
      l++; c=0;
      setTimeout(type,500);
    }
  }
}
type();
