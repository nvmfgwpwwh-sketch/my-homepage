/* ========= 粒子（初始化函数） ========= */
function loadParticles(isLight){

  tsParticles.load("tsparticles", {
    background: {
      color: isLight ? "#f1f5f9" : "#0f172a"
    },
    particles: {
      number: { value: 60 },
      color: { value: isLight ? "#0f172a" : "#ffffff" },
      opacity: { value: isLight ? 0.2 : 0.3 },
      size: { value: 2 },
      move: { enable: true, speed: 1 },
      links: {
        enable: true,
        color: isLight ? "#0f172a" : "#ffffff",
        opacity: 0.2
      }
    }
  });

}

/* ========= 打字机 ========= */
const text = "Welcome Home";
let i = 0;
function typing(){
  if(i < text.length){
    document.getElementById("title").innerHTML += text[i];
    i++;
    setTimeout(typing,100);
  }
}
typing();

/* ========= 时间 ========= */
function updateTime(){
  document.getElementById("time").innerText =
    new Date().toLocaleString();
}
setInterval(updateTime,1000);
updateTime();

/* ========= 主题切换（已修复） ========= */
const btn = document.getElementById("themeBtn");

function setTheme(isLight){

  if(isLight){
    document.body.classList.add("light");
    localStorage.setItem("theme","light");
    loadParticles(true);
    btn.innerText = "🌙 切换暗色";
  }else{
    document.body.classList.remove("light");
    localStorage.setItem("theme","dark");
    loadParticles(false);
    btn.innerText = "☀️ 切换亮色";
  }

}

/* 初始化主题 */
if(localStorage.getItem("theme")==="light"){
  setTheme(true);
}else{
  setTheme(false);
}

/* 点击切换 */
btn.onclick = ()=>{
  const isLight = !document.body.classList.contains("light");
  setTheme(isLight);
};

/* ========= 鼠标3D ========= */
const card = document.getElementById("card");

document.addEventListener("mousemove",(e)=>{
  let x = (window.innerWidth/2 - e.pageX)/30;
  let y = (window.innerHeight/2 - e.pageY)/30;
  card.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});