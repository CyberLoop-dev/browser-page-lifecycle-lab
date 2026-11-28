const log=document.getElementById("log"),visibility=document.getElementById("visibility");
function record(name,detail=""){const li=document.createElement("li");li.textContent=`${new Date().toLocaleTimeString()} · ${name}${detail? " · "+detail:""}`;log.prepend(li);}
function updateVisibility(){visibility.textContent="Visibility: "+document.visibilityState;}
window.addEventListener("pageshow",event=>record("pageshow",`persisted=${event.persisted}`));
window.addEventListener("pagehide",event=>record("pagehide",`persisted=${event.persisted}`));
document.addEventListener("visibilitychange",()=>{updateVisibility();record("visibilitychange",document.visibilityState);});
document.addEventListener("freeze",()=>record("freeze"));
document.addEventListener("resume",()=>record("resume"));
window.addEventListener("beforeunload",()=>record("beforeunload"));
document.getElementById("clear").addEventListener("click",()=>{log.replaceChildren();record("log cleared");});
updateVisibility();record("script ready");
