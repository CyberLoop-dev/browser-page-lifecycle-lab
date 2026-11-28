const log=document.getElementById("log");
function record(name,detail=""){const li=document.createElement("li");li.textContent=`${new Date().toLocaleTimeString()} · ${name}${detail? " · "+detail:""}`;log.prepend(li);}
window.addEventListener("pageshow",e=>record("pageshow",`persisted=${e.persisted}`));
window.addEventListener("pagehide",e=>record("pagehide",`persisted=${e.persisted}`));
document.addEventListener("visibilitychange",()=>record("visibilitychange",document.visibilityState));
document.getElementById("back").addEventListener("click",()=>history.back());
record("script ready");
