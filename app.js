const desktop = document.getElementById("desktop");
let backendUrl = localStorage.getItem("agent_node") || "";

// ساخت پنجره‌ها
const windows = {
    mind: createWin("Mind (فکر)", 10, 10, 300, 400),
    browser: createWin("Browser (مرورگر)", 320, 10, 500, 300),
    terminal: createWin("Terminal (اجرا)", 320, 320, 500, 150)
};

function createWin(title, x, y, w, h) {
    const win = document.createElement("div");
    win.className = "window";
    win.style = `left:${x}px; top:${y}px; width:${w}px; height:${h}px;`;
    win.innerHTML = `<div class="titlebar"><span>${title}</span></div><div class="content"></div>`;
    desktop.appendChild(win);
    return win.querySelector(".content");
}

// ذخیره لینک بک‌اِند
document.getElementById("saveUrl").onclick = () => {
    backendUrl = document.getElementById("backendUrl").value;
    localStorage.setItem("agent_node", backendUrl);
    alert("ذخیره شد!");
};

// اجرای تسک
document.getElementById("run").onclick = () => {
    const task = document.getElementById("taskInput").value;
    if(!backendUrl) return alert("اول لینک کولب رو وارد کن!");
    
    // پاکسازی پنجره‌ها
    Object.values(windows).forEach(w => w.innerHTML = "");
    
    const sse = new EventSource(`${backendUrl}/run?task=${encodeURIComponent(task)}`);
    
    sse.onmessage = (e) => {
        const data = e.data;
        if(data.startsWith("think:")) windows.mind.innerHTML += `> ${data.replace("think:","")}\n`;
        if(data.startsWith("browser:")) windows.browser.innerHTML += `${data.replace("browser:","")}\n`;
        if(data.startsWith("term:")) windows.terminal.innerHTML += `$ ${data.replace("term:","")}\n`;
        if(data === "done") sse.close();
        
        // اسکرول خودکار به پایین
        Object.values(windows).forEach(w => w.scrollTop = w.scrollHeight);
    };
};
