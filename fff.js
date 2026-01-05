// HEADER
const header = document.createElement("header");
header.textContent = "Welcome to My JS Website";
header.style.cssText = `
  background: #189e68;
  color: #fff;
  padding: 18px;
  font-size: 24px;
  text-align: center;
  font-family: Verdana, sans-serif;
  border-bottom: 4px solid #0d5c3f;
`;
document.body.appendChild(header);

// NAV
const nav = document.createElement("nav");
nav.style.cssText = `
  background: linear-gradient(90deg, #ff9800, #ff5722);
  padding: 12px;
  text-align: center;
  border-radius: 6px;
  box-shadow: 0 3px 6px rgba(0,0,0,0.15);
`;
// helper function
function makeBtn(txt){
  const b = document.createElement("button");
  b.textContent = txt;
  b.style.cssText = "margin:6px; padding:8px 15px; cursor:pointer; border-radius:4px; border:none; font-weight:bold;";
  return b;
}

// buttons
const homeBtn = makeBtn("Home");
const aboutBtn = makeBtn("About");
const serviceBtn = makeBtn("Services");
const contactBtn = makeBtn("Contact");

nav.append(homeBtn, aboutBtn, serviceBtn, contactBtn);
document.body.appendChild(nav);

// MAIN CONTENT
const content = document.createElement("div");
content.style.cssText = `
  margin: 30px auto;
  padding: 25px;
  width: 80%;
  min-height: 400px;
  background: #fafafa;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  font-family: Arial, sans-serif;
`;
document.body.appendChild(content);

//  FUNCTIONS
function showHome(){
  content.innerHTML = `<h2>Home</h2><ol><li>HTML Basics</li><li>CSS Styling</li><li>JavaScript Programming</li></ol>`;
}

//About me
function showAbout(){
  content.innerHTML = `
    <h2>About Me</h2>
    <div style="display:flex; align-items:center; gap:20px;">
      <div>
        <p><strong>Name:</strong> Rowda Mohamed Hussein</p>
        <p><strong>Uni:</strong> Jazeera University</p>
        <p><strong>Faculty:</strong> CS & IT</p>
        <p><strong>ID:</strong> 1500986</p>
        <p><strong>Skill:</strong> Crochet and Tailor</p>
        <p><strong>Tell:</strong> 0612227891</p>
        <a href="https://www.aaranonline.com" target="_blank" style="color: #189e68; font-weight: bold; text-decoration: none;">Aaran hype</a>
      </div>
      <img src="rowdo.jpeg" alt="Rowda" style="width:160px; height:auto; border-radius:5px; border:2px solid #ddd;">
    </div>`;
}

//contect
function showContact() {
  content.innerHTML = `
    
    <form style="display:flex; flex-direction:column; gap:15px; width:100%; max-width:400px; margin:20px auto; padding:20px; background:#fff; border-radius:10px; box-shadow: 0 2px 5px rgba(0,0,0,0.05);">
      
      <div style="display:flex; flex-direction:column; gap:5px;">
        <label style="font-weight:bold; font-size:14px;">Magacaaga:</label>
        <input type="text" placeholder="Gali magacaaga" style="padding:12px; border:1px solid #ddd; border-radius:5px; outline:none;">
      </div>

      <div style="display:flex; flex-direction:column; gap:5px;">
        <label style="font-weight:bold; font-size:14px;">Email-kaaga:</label>
        <input type="email" placeholder="Gali Email-ka" style="padding:12px; border:1px solid #ddd; border-radius:5px; outline:none;">
      </div>

      <div style="display:flex; flex-direction:column; gap:5px;">
        <label style="font-weight:bold; font-size:14px;">Fariintaada:</label>
        <textarea placeholder="Maxaad nala wadaagi lahayd?" style="padding:12px; border:1px solid #ddd; border-radius:5px; height:100px; outline:none; resize:none;"></textarea>
      </div>

      <button type="button" style="
        padding:12px; 
        background:#189e68; 
        color:white; 
        border:none; 
        border-radius:5px; 
        cursor:pointer; 
        font-weight:bold;
        font-size:16px;
        transition: 0.3s;
      " 
      onmouseover="this.style.background='#0d5c3f'" 
      onmouseout="this.style.background='#189e68'">
        Dir Fariinta
      </button>

    </form>`;
}

function showServices() {
  content.innerHTML = `
    <h2>Services</h2>
    <h3>Chapter 7 – Objects (16 Examples)</h3>
    <div id="ch7btns"></div>
    <div id="ch7out" style="margin-top:12px; padding:15px; border:1px solid #ccc; background:#f0f0f0; min-height:40px; border-radius:4px;"></div>

    <hr>
    <h3>Chapter 8 – DOM Examples</h3>
    <div id="createArea" style="margin-bottom:10px; color:#189e68; font-weight:bold;"></div>
    <button onclick="createEl()">Add Name</button>
    <button onclick="removeEl()">Remove Name</button>

    <hr>
    <h3>Chapter 9 – Events (Mouse Interaction)</h3>
    <div id="mouseBox" style="
        border:4px solid #0f8d32; 
        padding:40px; 
        text-align:center; 
        cursor:pointer; 
        font-size:20px; 
        font-weight:bold; 
        transition: all 0.3s ease;
        background: #fff;
    ">
      Mouse isticmaal
    </div>
    <p>Xaaladda: <span id="mouseStatus" style="color:blue; font-weight:bold;">Suxul-baro</span></p>
  `;

  // CHAPTER 7 LOGIC 
  const obj = { name: "Rowda", age: 17 };
  const out = document.getElementById("ch7out");
  const btns = document.getElementById("ch7btns");

  const ex7 = [
    { t: "1 Literal", f: () => out.textContent = JSON.stringify(obj) },
    { t: "2 Dot", f: () => out.textContent = obj.name },
    { t: "3 Bracket", f: () => out.textContent = obj["age"] },
    { t: "4 Add", f: () => { obj.city="Mogadisho"; out.textContent="Added Mog"; } },
    { t: "5 Modify", f: () => { obj.age=17; out.textContent="Age 17"; } },
    { t: "6 Delete", f: () => { delete obj.city; out.textContent="Deleted city"; } },
    { t: "7 hasOwn", f: () => out.textContent=obj.hasOwnProperty("name") },
    { t: "8 For..in", f: () => { let s=""; for(let k in obj) s+=k+": "+obj[k]+" "; out.textContent=s; } },
    { t: "9 Keys", f: () => out.textContent=Object.keys(obj) },
    { t: "10 Values", f: () => out.textContent=Object.values(obj) },
    { t: "11 Entries", f: () => out.textContent=JSON.stringify(Object.entries(obj)) },
    { t: "12 Method", f: () => { obj.say=()=>"Rowda"; out.textContent=obj.say(); } },
    { t: "13 Constructor", f: () => { function P(n){this.n=n} const m=new P("Ali"); out.textContent=m.n; } },
    { t: "14 Proto", f: () => { function K(){} K.prototype.a=10; const k=new K(); out.textContent=k.a; } },
    { t: "15 Parse", f: () => { const j=JSON.parse('{"x":1}'); out.textContent=j.x; } },
    { t: "16 Stringify", f: () => out.textContent=JSON.stringify(obj) }
  ];

  ex7.forEach(e => {
    const b = document.createElement("button");
    b.textContent = e.t;
    b.style.cssText = "margin:2px; padding:5px; background:#189e68; color:white; border:none; cursor:pointer; font-size:11px;";
    b.onclick = e.f;
    btns.appendChild(b);
  });

// CHAPTER 8 GLOBAL 
  window.createEl = () => {
    const area = document.getElementById("createArea");
    if (!document.getElementById("newEl")) {
      const d = document.createElement("p");
      d.id = "newEl";
      d.textContent = "Rowda Mohamed Hussein";
      area.appendChild(d);
    }
  };
  window.removeEl = () => {
    const el = document.getElementById("newEl");
    if (el) el.remove();
  };

  // CHAPTER 9 GLOBAL
  const mb = document.getElementById("mouseBox");
  const ms = document.getElementById("mouseStatus");

  mb.onmouseover = () => {
    mb.style.background = "#ff9800";
    mb.style.color = "white";
    ms.textContent = "Mouse-ka waa dusha";
  };
  mb.onmouseout = () => {
    mb.style.background = "#ffffff";
    mb.style.color = "black";
    ms.textContent = "Mouse-ka waa laga qaaday";
  };
  mb.onclick = () => {
    mb.style.background = "#9c27b0";
    mb.style.color = "#fff";
    ms.textContent = "Waa la gujiyey (Clicked)!";
  };
}

// NAV EVENTS
homeBtn.onclick = showHome;
aboutBtn.onclick = showAbout;
serviceBtn.onclick = showServices;
contactBtn.onclick = showContact;

// FOOTER
const footer = document.createElement("footer");
footer.textContent = "Prepared by Class B B15";
footer.style.cssText = "margin-top:25px; padding:15px; background:orange; color:white; text-align:center;";
document.body.appendChild(footer);

// Initialize
showHome();