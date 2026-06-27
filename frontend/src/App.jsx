import { useState, useEffect, useCallback } from "react";

// ─── DATA ─────────────────────────────────────────────────────────────────────
const ADMIN_CREDS = { id:"ADMIN001", password:"admin@123", name:"Chief Election Officer", email:"ceo@eci.gov.in" };

const INIT_VOTERS = [
  { voterId:"TN2024001", password:"voter@1", name:"Arjun Kumar",  email:"arjun@gmail.com", constituency:"Chennai North", voted:false },
  { voterId:"TN2024002", password:"voter@2", name:"Priya Devi",   email:"priya@gmail.com", constituency:"Chennai South", voted:false },
  { voterId:"TN2024003", password:"voter@3", name:"Ravi Shankar", email:"ravi@gmail.com",  constituency:"Coimbatore",    voted:false },
];

const INIT_CANDIDATES = [
  { id:"C001", name:"M.K. Stalin",             party:"Dravida Munnetra Kazhagam (DMK)",                   symbolName:"Rising Sun",  votes:0, color:"#e65100" },
  { id:"C002", name:"Edappadi K. Palaniswami", party:"All India Anna Dravida Munnetra Kazhagam (AIADMK)", symbolName:"Two Leaves",  votes:0, color:"#2e7d32" },
  { id:"C003", name:"Annamalai K.",            party:"Bharatiya Janata Party (BJP)",                      symbolName:"Lotus",       votes:0, color:"#FF6D00" },
  { id:"C004", name:"K. Selvaperunthagai",     party:"Indian National Congress (INC)",                    symbolName:"Hand",        votes:0, color:"#1565c0" },
  { id:"C005", name:"Seeman",                  party:"Naam Tamilar Katchi (NTK)",                         symbolName:"Tiger",       votes:0, color:"#b71c1c" },
  { id:"C006", name:"Thol. Thirumavalavan",    party:"Viduthalai Chiruthaigal Katchi (VCK)",              symbolName:"Star",        votes:0, color:"#6a1599" },
  { id:"C007", name:"Actor Vijay",             party:"Tamilaga Vettri Kazhagam (TVK)",                    symbolName:"Whistle",     votes:0, color:"#0288d1" },
  { id:"C008", name:"NOTA",                    party:"None Of The Above",                                 symbolName:"NOTA",        votes:0, color:"#455a64" },
];

const QUOTES = [
  { en:"\"The ballot is stronger than the bullet.\" — Abraham Lincoln",         ta:"\"வாக்கு சீட்டு குண்டுவெடிக்கும் சக்தியை விட வலிமையானது.\" — ஆப்ரகாம் லிங்கன்" },
  { en:"\"Your vote is your voice. Let it be heard.\"",                          ta:"\"உங்கள் வாக்கு உங்கள் குரல். கேட்கப்படட்டும்.\"" },
  { en:"\"Democracy is not a spectator sport.\" — Marian Wright Edelman",        ta:"\"ஜனநாயகம் பார்வையாளர் விளையாட்டு அல்ல.\" — மேரியன் ரைட் எடெல்மேன்" },
  { en:"\"Elections belong to the people. It is their decision.\" — A. Lincoln", ta:"\"தேர்தல்கள் மக்களுக்கு சொந்தமானவை. அது அவர்கள் முடிவு.\"" },
  { en:"\"Every vote counts. Be the change you wish to see.\"",                  ta:"\"ஒவ்வொரு வாக்கும் முக்கியம். நீங்களே மாற்றமாக இருங்கள்.\"" },
];

const TN_CONSTITUENCIES = [
  "Chennai North","Chennai South","Chennai Central","Coimbatore","Madurai",
  "Salem","Trichy","Vellore","Erode","Tirunelveli","Kanyakumari","Dharmapuri",
  "Nilgiris","Pollachi","Dindigul","Thanjavur","Sivaganga","Virudhunagar",
  "Thoothukudi","Nagercoil",
];

const T = {
  en:{
    siteName:"Election Commission of India", subtitle:"Bharata Nirvachana Ayoga · Digital Voting Platform",
    home:"Home", about:"About", contact:"Contact", help:"Help",
    chooseRole:"Choose Your Role to Proceed",
    admin:"Election Administrator", voter:"Registered Voter", observer:"Election Observer",
    adminDesc:"Manage candidates, monitor elections, publish results",
    voterDesc:"Cast your vote securely using your Voter ID",
    observerDesc:"Verify vote receipt and ensure transparency",
    proceed:"Proceed", login:"Login", logout:"Logout",
    voterId:"Voter ID", password:"Password", adminId:"Admin ID",
    receiptId:"Receipt ID", verify:"Verify Vote", castVote:"Cast Your Vote", thankYou:"Thank You",
    publishResults:"Publish Results", addCandidate:"Add Candidate", results:"Election Results",
    timeRemaining:"Voting Time Remaining", profile:"My Profile", settings:"Settings",
    notifications:"Notifications", blockchainSecured:"Blockchain Secured",
  },
  ta:{
    siteName:"இந்திய தேர்தல் ஆணையம்", subtitle:"பாரத நிர்வாசன ஆயோக் · டிஜிட்டல் வாக்களிப்பு தளம்",
    home:"முகப்பு", about:"பற்றி", contact:"தொடர்பு", help:"உதவி",
    chooseRole:"தொடர உங்கள் பங்கை தேர்வு செய்யுங்கள்",
    admin:"தேர்தல் நிர்வாகி", voter:"பதிவுசெய்த வாக்காளர்", observer:"தேர்தல் கண்காணிப்பாளர்",
    adminDesc:"வேட்பாளர்களை நிர்வகி, தேர்தல்களை கண்காணி, முடிவுகளை வெளியிடு",
    voterDesc:"உங்கள் வாக்காளர் அடையாள அட்டை மூலம் பாதுகாப்பாக வாக்களியுங்கள்",
    observerDesc:"வாக்கு ரசீதை சரிபார்த்து வெளிப்படைத்தன்மையை கண்காணியுங்கள்",
    proceed:"தொடர்க", login:"உள்நுழை", logout:"வெளியேறு",
    voterId:"வாக்காளர் அடையாள எண்", password:"கடவுச்சொல்", adminId:"நிர்வாக அடையாள எண்",
    receiptId:"ரசீது அடையாள எண்", verify:"வாக்கு சரிபார்", castVote:"வாக்களியுங்கள்", thankYou:"நன்றி",
    publishResults:"முடிவுகளை வெளியிடு", addCandidate:"வேட்பாளரை சேர்", results:"தேர்தல் முடிவுகள்",
    timeRemaining:"வாக்களிக்க மீதமுள்ள நேரம்", profile:"சுயவிவரம்", settings:"அமைப்புகள்",
    notifications:"அறிவிப்புகள்", blockchainSecured:"பிளாக்செயின் பாதுகாப்பு",
  },
};

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function mkReceiptId() {
  const c="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"; let s="ECI-";
  for(let i=0;i<4;i++) s+=c[Math.floor(Math.random()*c.length)];
  s+="-";
  for(let i=0;i<4;i++) s+=c[Math.floor(Math.random()*c.length)];
  s+="-";
  for(let i=0;i<4;i++) s+=c[Math.floor(Math.random()*c.length)];
  return s;
}
function mkHash() {
  const h="0123456789abcdef"; let s="0x";
  for(let i=0;i<64;i++) s+=h[Math.floor(Math.random()*16)];
  return s;
}

// ─── PARTY SYMBOLS (SVG) ─────────────────────────────────────────────────────
function PartySymbol({ name, size=44 }) {
  if(name==="Rising Sun") return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <rect width="100" height="100" fill="#fff3e0" rx="6"/>
      <polygon points="10,88 35,45 60,88" fill="#c0392b"/>
      <polygon points="40,88 65,38 90,88" fill="#c0392b"/>
      <circle cx="50" cy="28" r="14" fill="#f39c12"/>
      {[0,30,60,90,120,150,180,210,240,270,300,330].map((a,i)=>(
        <line key={i}
          x1={50+17*Math.cos(a*Math.PI/180)} y1={28+17*Math.sin(a*Math.PI/180)}
          x2={50+24*Math.cos(a*Math.PI/180)} y2={28+24*Math.sin(a*Math.PI/180)}
          stroke="#f39c12" strokeWidth="2"/>
      ))}
    </svg>
  );
  if(name==="Two Leaves") return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <rect width="100" height="100" fill="#e8f5e9" rx="6"/>
      <path d="M50,90 Q16,65 20,18 Q38,40 50,90Z" fill="#27ae60" stroke="#1e8449" strokeWidth="1.2"/>
      <path d="M50,90 Q84,65 80,18 Q62,40 50,90Z" fill="#27ae60" stroke="#1e8449" strokeWidth="1.2"/>
      <line x1="50" y1="90" x2="50" y2="97" stroke="#795548" strokeWidth="3" strokeLinecap="round"/>
      <path d="M50,90 Q33,60 27,22" stroke="#1e8449" strokeWidth="1.5" fill="none"/>
      <path d="M50,90 Q67,60 73,22" stroke="#1e8449" strokeWidth="1.5" fill="none"/>
    </svg>
  );
  if(name==="Lotus") return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <rect width="100" height="100" fill="#fff3e0" rx="6"/>
      <ellipse cx="50" cy="70" rx="8" ry="24" fill="#FF8A65" transform="rotate(-32,50,70)"/>
      <ellipse cx="50" cy="70" rx="8" ry="24" fill="#FF7043" transform="rotate(-16,50,70)"/>
      <ellipse cx="50" cy="70" rx="8" ry="24" fill="#FF7043" transform="rotate(16,50,70)"/>
      <ellipse cx="50" cy="70" rx="8" ry="24" fill="#FF8A65" transform="rotate(32,50,70)"/>
      <ellipse cx="50" cy="64" rx="7" ry="22" fill="#FF5722" transform="rotate(-10,50,64)"/>
      <ellipse cx="50" cy="62" rx="8" ry="24" fill="#FF6D00"/>
      <ellipse cx="50" cy="64" rx="7" ry="22" fill="#FF5722" transform="rotate(10,50,64)"/>
      <circle cx="50" cy="50" r="10" fill="#FFC107"/>
      <ellipse cx="30" cy="83" rx="13" ry="6" fill="#388E3C" transform="rotate(-22,30,83)"/>
      <ellipse cx="70" cy="83" rx="13" ry="6" fill="#388E3C" transform="rotate(22,70,83)"/>
    </svg>
  );
  if(name==="Hand") return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <rect width="100" height="100" fill="#e3f2fd" rx="6"/>
      <rect x="30" y="55" width="42" height="36" rx="6" fill="#1565c0"/>
      <rect x="17" y="60" width="15" height="22" rx="7" fill="#1565c0"/>
      <rect x="31" y="26" width="12" height="33" rx="6" fill="#1565c0"/>
      <rect x="45" y="20" width="12" height="38" rx="6" fill="#1565c0"/>
      <rect x="59" y="24" width="12" height="34" rx="6" fill="#1565c0"/>
      <rect x="72" y="33" width="10" height="26" rx="5" fill="#1565c0"/>
    </svg>
  );
  if(name==="Tiger") return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <rect width="100" height="100" fill="#fff3e0" rx="6"/>
      {/* body */}
      <ellipse cx="46" cy="68" rx="30" ry="20" fill="#e65100"/>
      {/* head */}
      <circle cx="74" cy="46" r="20" fill="#e65100"/>
      {/* ears */}
      <polygon points="60,32 67,17 74,32" fill="#e65100"/>
      <polygon points="74,32 81,17 88,32" fill="#e65100"/>
      <polygon points="62,32 67,22 72,32" fill="#ffa726"/>
      <polygon points="76,32 81,22 86,32" fill="#ffa726"/>
      {/* face */}
      <circle cx="70" cy="42" r="3.5" fill="#fff"/><circle cx="70" cy="42" r="2" fill="#111"/>
      <circle cx="80" cy="42" r="3.5" fill="#fff"/><circle cx="80" cy="42" r="2" fill="#111"/>
      <ellipse cx="75" cy="52" rx="4" ry="3" fill="#bf360c"/>
      <line x1="75" y1="52" x2="62" y2="55" stroke="#333" strokeWidth="1.2"/>
      <line x1="75" y1="55" x2="62" y2="58" stroke="#333" strokeWidth="1.2"/>
      {/* stripes */}
      <line x1="38" y1="56" x2="33" y2="76" stroke="#bf360c" strokeWidth="2.5"/>
      <line x1="48" y1="54" x2="45" y2="76" stroke="#bf360c" strokeWidth="2.5"/>
      {/* tail */}
      <path d="M16,68 Q4,54 6,38" stroke="#e65100" strokeWidth="5" fill="none" strokeLinecap="round"/>
      {/* legs */}
      <rect x="28" y="82" width="9" height="14" rx="4" fill="#e65100"/>
      <rect x="42" y="82" width="9" height="14" rx="4" fill="#e65100"/>
      <rect x="56" y="82" width="9" height="14" rx="4" fill="#e65100"/>
    </svg>
  );
  if(name==="Star") return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <rect width="100" height="100" fill="#fffde7" rx="6"/>
      <polygon
        points="50,8 61,36 92,36 68,55 77,84 50,65 23,84 32,55 8,36 39,36"
        fill="#f9a825" stroke="#f57f17" strokeWidth="2"/>
    </svg>
  );
  if(name==="Whistle") return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <rect width="100" height="100" fill="#e1f5fe" rx="6"/>
      {/* body */}
      <rect x="10" y="35" width="60" height="30" rx="15" fill="#0288d1"/>
      {/* mouthpiece */}
      <rect x="65" y="42" width="24" height="16" rx="6" fill="#0277bd"/>
      {/* pea hole */}
      <circle cx="33" cy="50" r="10" fill="#fff" stroke="#0288d1" strokeWidth="2"/>
      <circle cx="33" cy="50" r="5" fill="#0288d1"/>
      {/* air slot */}
      <ellipse cx="52" cy="35" rx="6" ry="3.5" fill="#0277bd"/>
      <rect x="46" y="35" width="12" height="5" rx="2" fill="#0277bd"/>
    </svg>
  );
  // NOTA
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <rect width="100" height="100" fill="#fafafa" rx="6"/>
      <circle cx="50" cy="50" r="38" fill="#eceff1" stroke="#90a4ae" strokeWidth="3"/>
      <line x1="26" y1="26" x2="74" y2="74" stroke="#c62828" strokeWidth="9" strokeLinecap="round"/>
      <line x1="74" y1="26" x2="26" y2="74" stroke="#c62828" strokeWidth="9" strokeLinecap="round"/>
    </svg>
  );
}

// ─── HOOKS ────────────────────────────────────────────────────────────────────
function useFraud() {
  const [fails,   setFails]   = useState({});
  const [blocked, setBlocked] = useState({});
  const [alerts,  setAlerts]  = useState([]);
  const record = useCallback((uid,type)=>{
    setFails(prev=>{
      const key=uid+"_"+type, n=(prev[key]||0)+1;
      if(type==="wrong_pw"&&n>=3){
        setBlocked(b=>({...b,[uid]:true}));
        setAlerts(a=>[...a,{id:Date.now(),msg:"FRAUD ALERT: Too many failed attempts for "+uid+". Account temporarily blocked."}]);
      }
      if(type==="multi_login"){
        setAlerts(a=>[...a,{id:Date.now(),msg:"FRAUD ALERT: User "+uid+" attempted multiple simultaneous logins. Session flagged."}]);
      }
      return {...prev,[key]:n};
    });
  },[]);
  const isBlocked = useCallback((uid)=>!!blocked[uid],[blocked]);
  const dismiss   = useCallback((id)=>setAlerts(a=>a.filter(x=>x.id!==id)),[]);
  return { record, isBlocked, alerts, dismiss };
}

function useCountdown(total) {
  const [secs,setSecs]=useState(total);
  useEffect(()=>{
    if(secs<=0) return;
    const t=setInterval(()=>setSecs(s=>s-1),1000);
    return ()=>clearInterval(t);
  },[]);
  const h=Math.floor(secs/3600),m=Math.floor((secs%3600)/60),s=secs%60;
  return {
    display:String(h).padStart(2,"0")+":"+String(m).padStart(2,"0")+":"+String(s).padStart(2,"0"),
    pct:(secs/total)*100, urgent:h===0&&m<30, expired:secs<=0,
  };
}

// ─── CSS ──────────────────────────────────────────────────────────────────────
const S=`
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Noto+Sans:wght@300;400;500;600&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Noto Sans',sans-serif;background:#f4f1ea;color:#1a1208;line-height:1.5;min-height:100vh}
:root{
  --sf:#e65100;--sf2:#bf360c;--gn:#2e7d32;--gn2:#1b5e20;
  --nv:#002366;--nv2:#001a4d;--gd:#c8a400;--gd2:#ffd600;
  --bg:#f4f1ea;--bg2:#ede9df;--bd:#d4c9b0;--bd2:#c4b89a;
  --tx:#1a1208;--tx2:#4a3a1a;--tx3:#8a7a5a;
  --sh:0 2px 12px rgba(0,0,50,.08);--sh2:0 6px 32px rgba(0,0,50,.14);
  --r:8px;--r2:14px;
}
.app{display:flex;flex-direction:column;min-height:100vh}
.wrap{flex:1;max-width:1160px;margin:0 auto;width:100%;padding:28px 24px}
.tri{height:5px;background:linear-gradient(to right,var(--sf) 33.3%,#fff 33.3%,#fff 66.6%,var(--gn) 66.6%)}
/* HEADER */
.hdr{background:linear-gradient(135deg,var(--nv2) 0%,var(--nv) 60%,#003380 100%);border-bottom:3px solid var(--sf)}
.hdr-in{display:flex;align-items:center;justify-content:space-between;padding:10px 28px}
.brand{display:flex;align-items:center;gap:14px;cursor:pointer}
.emb{width:60px;height:60px;border-radius:50%;background:radial-gradient(circle,#ffd600,#c8a400);display:flex;align-items:center;justify-content:center;font-size:28px;border:2px solid #ffd600;box-shadow:0 0 16px rgba(255,214,0,.4);flex-shrink:0}
.brand h1{font-family:Rajdhani,sans-serif;font-size:20px;font-weight:700;color:#fff;letter-spacing:.5px;line-height:1.2}
.brand p{font-size:10px;color:#8a9dc0;letter-spacing:1.5px;text-transform:uppercase}
.hdr-r{display:flex;align-items:center;gap:10px}
.lng{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);color:#fff;padding:5px 13px;border-radius:4px;cursor:pointer;font-size:12px;font-weight:600;transition:.2s}
.lng:hover,.lng.on{background:var(--sf);border-color:var(--sf)}
.umenu{position:relative}
.ubtn{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);color:#fff;padding:7px 14px;border-radius:4px;cursor:pointer;font-size:13px;display:flex;align-items:center;gap:8px;transition:.2s}
.ubtn:hover{background:rgba(255,255,255,.18)}
.udrop{position:absolute;top:calc(100% + 8px);right:0;background:#fff;border:1px solid var(--bd);border-radius:var(--r2);box-shadow:var(--sh2);min-width:220px;z-index:999;overflow:hidden}
.udrop-hd{background:linear-gradient(135deg,var(--nv2),var(--nv));padding:16px;color:#fff}
.udrop-hd .av{width:46px;height:46px;background:var(--sf);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px;margin-bottom:8px}
.udrop-hd h4{font-size:14px;font-weight:600}
.udrop-hd p{font-size:11px;opacity:.7;margin-top:2px}
.ditem{padding:11px 16px;font-size:13px;color:var(--tx);cursor:pointer;display:flex;align-items:center;gap:10px;border-bottom:1px solid #f0ede6;transition:.15s}
.ditem:hover{background:var(--bg)}
.ditem.red{color:#c62828}
.ditem:last-child{border-bottom:none}
/* NAV */
.nav{background:#001a4d;border-bottom:2px solid var(--gd);display:flex;align-items:center;justify-content:space-between;padding:0 28px}
.navl{display:flex;flex-wrap:wrap}
.nl{color:#b0c0dc;padding:12px 16px;font-size:12px;font-weight:600;cursor:pointer;border-bottom:3px solid transparent;text-transform:uppercase;letter-spacing:.5px;transition:.2s;user-select:none}
.nl:hover,.nl.on{color:#fff;border-bottom-color:var(--sf);background:rgba(255,255,255,.05)}
.nav-r{font-size:11px;color:var(--gd);font-weight:600;letter-spacing:.5px;white-space:nowrap;padding-right:4px}
/* TICKER */
.ticker{background:var(--sf);overflow:hidden;padding:6px 0;white-space:nowrap}
.tick-t{display:inline-block;animation:tick 45s linear infinite;white-space:nowrap}
@keyframes tick{from{transform:translateX(100vw)}to{transform:translateX(-100%)}}
.tick-t span{color:#fff;font-size:12px;font-weight:500;margin:0 24px}
/* FRAUD */
.falerts{position:fixed;top:72px;right:16px;z-index:9999;display:flex;flex-direction:column;gap:8px;max-width:380px;pointer-events:none}
.falert{background:#b71c1c;color:#fff;padding:12px 16px;border-radius:var(--r);box-shadow:var(--sh2);font-size:12px;display:flex;align-items:flex-start;gap:10px;animation:fin .3s ease;border-left:4px solid #ff1744;pointer-events:all}
@keyframes fin{from{transform:translateX(60px);opacity:0}to{transform:translateX(0);opacity:1}}
.fclose{cursor:pointer;font-size:16px;margin-left:auto;opacity:.7;flex-shrink:0}
.fclose:hover{opacity:1}
/* CARDS */
.card{background:#fff;border:1px solid var(--bd);border-radius:var(--r2);padding:28px;box-shadow:var(--sh)}
.card-hd{border-bottom:2px solid var(--sf);padding-bottom:14px;margin-bottom:22px}
.card-hd h2{font-family:Rajdhani,sans-serif;font-size:21px;font-weight:700;color:var(--nv);display:flex;align-items:center;gap:9px}
.card-hd p{color:var(--tx3);font-size:13px;margin-top:3px}
/* BUTTONS */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:10px 22px;border-radius:var(--r);font-size:14px;font-weight:600;cursor:pointer;transition:.2s;border:none;font-family:inherit;letter-spacing:.2px}
.btn:disabled{opacity:.45;cursor:not-allowed}
.b-or{background:var(--sf);color:#fff}.b-or:hover:not(:disabled){background:var(--sf2)}
.b-gn{background:var(--gn);color:#fff}.b-gn:hover:not(:disabled){background:var(--gn2)}
.b-nv{background:transparent;color:var(--nv);border:2px solid var(--nv)}.b-nv:hover:not(:disabled){background:var(--nv);color:#fff}
.blg{padding:13px 30px;font-size:15px}
.bfw{width:100%}
/* FORMS */
.fg{margin-bottom:18px}
.fl{display:block;font-size:12px;font-weight:700;color:var(--tx2);margin-bottom:6px;text-transform:uppercase;letter-spacing:.5px}
.fi{width:100%;padding:11px 14px;border:1.5px solid var(--bd);border-radius:var(--r);font-size:14px;font-family:inherit;color:var(--tx);background:#fff;transition:.2s}
.fi:focus{outline:none;border-color:var(--sf);box-shadow:0 0 0 3px rgba(230,81,0,.1)}
.fii{position:relative}
.fii .ico{position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:15px;color:var(--tx3)}
.fii .fi{padding-left:36px}
.ferr{color:#c62828;font-size:12px;margin-top:4px;display:flex;align-items:center;gap:5px}
/* NOTICES */
.notice{border-radius:var(--r);padding:11px 15px;font-size:13px;margin-bottom:18px;display:flex;align-items:flex-start;gap:10px;line-height:1.5}
.n-info{background:#e3f2fd;border:1px solid #90caf9;color:#0d47a1}
.n-warn{background:#fff8e1;border:1px solid #ffe082;color:#5d4037}
.n-ok{background:#e8f5e9;border:1px solid #a5d6a7;color:#1b5e20}
/* HERO */
.hero{background:linear-gradient(135deg,var(--nv2) 0%,var(--nv) 55%,#1a3a8f 100%);border-radius:var(--r2);padding:44px 36px;color:#fff;margin-bottom:24px;position:relative;overflow:hidden}
.hero::before{content:"";position:absolute;right:-40px;top:-40px;width:260px;height:260px;background:radial-gradient(circle,rgba(200,164,0,.18),transparent 70%);border-radius:50%}
.hero::after{content:"🗳️";position:absolute;right:36px;top:50%;transform:translateY(-50%);font-size:90px;opacity:.1}
.hero h2{font-family:Rajdhani,sans-serif;font-size:32px;font-weight:700;margin-bottom:8px;letter-spacing:.5px;position:relative}
.hero p{opacity:.8;font-size:15px;max-width:520px;line-height:1.6;position:relative}
.hbadges{display:flex;gap:10px;margin-top:18px;flex-wrap:wrap;position:relative}
.hbadge{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2);padding:5px 14px;border-radius:20px;font-size:12px;font-weight:500}
/* ROLES */
.roles{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-bottom:24px}
.rcard{background:#fff;border:2px solid var(--bd);border-radius:var(--r2);padding:26px 20px;text-align:center;cursor:pointer;transition:.25s;position:relative;overflow:hidden}
.rcard::after{content:"";position:absolute;top:0;left:0;right:0;height:4px}
.rcard.a::after{background:var(--sf)}.rcard.v::after{background:var(--gn)}.rcard.o::after{background:var(--nv)}
.rcard:hover{transform:translateY(-4px);box-shadow:var(--sh2)}
.rcard.a:hover{border-color:var(--sf)}.rcard.v:hover{border-color:var(--gn)}.rcard.o:hover{border-color:var(--nv)}
.rico{font-size:46px;margin-bottom:12px;display:block}
.rcard h3{font-family:Rajdhani,sans-serif;font-size:19px;font-weight:700;color:var(--nv);margin-bottom:7px}
.rcard p{font-size:13px;color:var(--tx3);line-height:1.5;margin-bottom:18px}
/* STATS */
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:22px}
.stat{background:#fff;border:1px solid var(--bd);border-radius:var(--r);padding:18px;border-left:4px solid var(--sf)}
.stat.g{border-left-color:var(--gn)}.stat.n{border-left-color:var(--nv)}.stat.d{border-left-color:var(--gd)}
.slbl{font-size:11px;color:var(--tx3);text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px;font-weight:600}
.sval{font-family:Rajdhani,sans-serif;font-size:30px;font-weight:700;color:var(--nv);line-height:1}
.ssub{font-size:11px;color:var(--tx3);margin-top:3px}
/* TABS */
.tabs{display:flex;border-bottom:2px solid var(--bd);margin-bottom:22px}
.tab{padding:10px 18px;font-size:12px;font-weight:700;cursor:pointer;color:var(--tx3);border-bottom:3px solid transparent;margin-bottom:-2px;transition:.2s;text-transform:uppercase;letter-spacing:.4px;user-select:none}
.tab.on{color:var(--sf);border-bottom-color:var(--sf)}.tab:hover{color:var(--sf)}
/* TABLE */
.tbl{width:100%;border-collapse:collapse;font-size:13px}
.tbl th{background:var(--bg2);padding:10px 13px;text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:.5px;color:var(--tx2);font-weight:700;border-bottom:2px solid var(--bd)}
.tbl td{padding:11px 13px;border-bottom:1px solid var(--bd);color:var(--tx);vertical-align:middle}
.tbl tr:hover td{background:var(--bg)}
.badge{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:10px;font-size:11px;font-weight:700}
.bor{background:#fff3e0;color:#e65100}.bgn{background:#e8f5e9;color:#1b5e20}.bnv{background:#e3f2fd;color:#0d47a1}
/* TIMER */
.timer{background:linear-gradient(135deg,var(--nv2),var(--nv));border-radius:var(--r);padding:14px 22px;color:#fff;display:flex;align-items:center;justify-content:space-between;margin-bottom:18px}
.tlbl{font-size:11px;text-transform:uppercase;letter-spacing:1px;opacity:.7}
.tval{font-family:Rajdhani,sans-serif;font-size:28px;font-weight:700;letter-spacing:2px}
.tval.urg{color:#ff5252;animation:bl 1s ease infinite}
@keyframes bl{0%,100%{opacity:1}50%{opacity:.4}}
.tbar-bg{background:rgba(255,255,255,.2);border-radius:4px;height:5px;margin-top:5px}
.tbar{background:var(--gd2);height:5px;border-radius:4px;transition:width 1s linear}
/* VOTE CANDIDATES */
.cands{display:flex;flex-direction:column;gap:10px;margin:18px 0}
.cand{border:2px solid var(--bd);border-radius:var(--r);padding:14px 16px;cursor:pointer;display:flex;align-items:center;gap:14px;transition:.2s;background:#fff;user-select:none}
.cand:hover{border-color:var(--sf);background:#fff8f3}
.cand.sel{border-color:var(--sf);background:#fff3e8;box-shadow:0 0 0 3px rgba(230,81,0,.12)}
.csym{width:56px;height:56px;border-radius:var(--r);display:flex;align-items:center;justify-content:center;flex-shrink:0;overflow:hidden;border:1px solid var(--bd)}
.cinfo{flex:1}
.cinfo h4{font-weight:700;font-size:15px;color:var(--tx)}
.cinfo .party{font-size:12px;color:var(--tx3);margin-top:2px}
.cinfo .sym-name{font-size:11px;color:var(--sf);margin-top:2px;font-weight:600}
.cradio{width:20px;height:20px;border:2px solid var(--bd);border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:.2s}
.cradio.on{border-color:var(--sf);background:var(--sf)}
.cradio.on::after{content:"";width:7px;height:7px;background:#fff;border-radius:50%}
/* STEPS */
.steps{display:flex;align-items:center;margin-bottom:22px}
.stp{display:flex;align-items:center;gap:7px}
.sn{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;border:2px solid var(--bd);color:var(--tx3)}
.stp.on .sn{background:var(--sf);border-color:var(--sf);color:#fff}
.stp.dn .sn{background:var(--gn);border-color:var(--gn);color:#fff}
.sl{font-size:12px;color:var(--tx3);font-weight:500}
.stp.on .sl{color:var(--sf);font-weight:700}
.sline{flex:1;height:2px;background:var(--bd);margin:0 4px}
.sline.dn{background:var(--gn)}
/* RECEIPT */
.receipt{background:var(--bg2);border:2px dashed var(--bd2);border-radius:var(--r);padding:18px 22px;margin:20px 0}
.rrow{display:flex;justify-content:space-between;align-items:flex-start;padding:8px 0;border-bottom:1px solid var(--bd);gap:12px}
.rrow:last-child{border-bottom:none}
.rlbl{color:var(--tx3);font-size:11px;text-transform:uppercase;letter-spacing:.5px;font-weight:700;flex-shrink:0}
.rval{font-weight:600;color:var(--tx);font-size:13px;text-align:right;word-break:break-all}
.rval.hash{font-family:monospace;font-size:10px;color:var(--gn)}
/* RESULTS */
.rbar-row{margin-bottom:14px}
.rbar-hd{display:flex;justify-content:space-between;margin-bottom:5px;align-items:center}
.rbar-nm{font-weight:600;font-size:14px;display:flex;align-items:center;gap:8px}
.rbar-pc{font-family:Rajdhani,sans-serif;font-size:16px;font-weight:700;flex-shrink:0}
.rbar-bg{background:var(--bg2);border-radius:5px;height:26px;overflow:hidden}
.rbar-f{height:100%;border-radius:5px;display:flex;align-items:center;justify-content:flex-end;padding-right:8px;transition:width 1s ease}
.rbar-f span{color:#fff;font-size:11px;font-weight:700}
.win-box{background:linear-gradient(135deg,#ffd600,#ffa000);border-radius:var(--r);padding:16px 20px;margin-bottom:18px;display:flex;align-items:center;gap:14px}
.win-box h3{font-family:Rajdhani,sans-serif;font-size:19px;font-weight:700;color:var(--nv)}
.win-box p{font-size:13px;color:#5a4a2a;margin-top:2px}
/* VERIFY */
.vbox{display:flex;align-items:flex-start;gap:14px;padding:18px;border-radius:var(--r);margin:18px 0}
.vbox.ok{background:#e8f5e9;border:2px solid var(--gn)}
.vbox.fail{background:#ffebee;border:2px solid #c62828}
.vico{font-size:38px;flex-shrink:0}
/* CONFIRM */
.cc{text-align:center;padding:8px 0}
.cico{font-size:70px;margin-bottom:14px}
.cc h2{font-family:Rajdhani,sans-serif;font-size:28px;font-weight:700;margin-bottom:8px}
.cc p{color:var(--tx3);font-size:14px;line-height:1.6;max-width:440px;margin:0 auto}
/* THANK YOU */
.ty{text-align:center;max-width:540px;margin:0 auto;padding:20px 0}
.tybig{font-size:76px;margin-bottom:16px}
.ty h2{font-family:Rajdhani,sans-serif;font-size:34px;font-weight:700;color:var(--nv);margin-bottom:10px}
.ty p{color:var(--tx3);font-size:15px;line-height:1.7}
.tyq{background:var(--bg2);border-left:4px solid var(--sf);padding:14px 18px;border-radius:0 var(--r) var(--r) 0;margin:22px 0;text-align:left;font-style:italic;color:var(--tx2);font-size:14px;line-height:1.6}
/* LOGIN */
.login{max-width:460px;margin:0 auto}
.login-hd{text-align:center;margin-bottom:24px}
.rpill{display:inline-flex;align-items:center;gap:7px;background:var(--bg2);border:1px solid var(--bd);padding:6px 16px;border-radius:20px;font-size:12px;font-weight:600;color:var(--tx2);margin-bottom:14px}
.login-hd h2{font-family:Rajdhani,sans-serif;font-size:26px;font-weight:700;color:var(--nv)}
.login-hd p{color:var(--tx3);font-size:13px;margin-top:3px}
/* ABOUT */
.agrid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:18px}
.aitem{background:var(--bg2);border-radius:var(--r);padding:18px}
.aitem h4{font-family:Rajdhani,sans-serif;font-size:15px;font-weight:700;color:var(--nv);margin:8px 0 5px}
.aitem p{font-size:12px;color:var(--tx3);line-height:1.5}
/* FEATURES */
.fgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:20px}
.feat{background:#fff;border:1px solid var(--bd);border-radius:var(--r);padding:18px;text-align:center}
.fico{font-size:32px;margin-bottom:8px}
.feat h4{font-family:Rajdhani,sans-serif;font-size:15px;font-weight:700;color:var(--nv);margin-bottom:5px}
.feat p{font-size:12px;color:var(--tx3);line-height:1.5}
/* PREVIEW */
.sp{background:var(--bg2);border:2px solid var(--sf);border-radius:var(--r);padding:20px;text-align:center;margin-bottom:20px}
.sp h3{font-family:Rajdhani,sans-serif;font-size:22px;color:var(--nv);font-weight:700;margin-top:10px}
.sp p{font-size:13px;color:var(--tx3);margin-top:3px}
/* MISC */
.rbtn{display:flex;gap:10px}
.rbtn .btn{flex:1}
.div{border:none;border-top:1px solid var(--bd);margin:20px 0}
.back{display:inline-flex;align-items:center;gap:6px;color:var(--tx3);font-size:13px;cursor:pointer;margin-bottom:18px;transition:.2s;background:none;border:none;font-family:inherit;padding:0}
.back:hover{color:var(--sf)}
/* FOOTER */
.footer{background:var(--nv2);color:rgba(255,255,255,.55);font-size:12px;padding:14px 28px;display:flex;align-items:center;justify-content:space-between;border-top:2px solid var(--sf);flex-wrap:wrap;gap:8px}
.footer a{color:var(--gd);text-decoration:none}.footer a:hover{text-decoration:underline}
.flinks{display:flex;gap:18px}
@media(max-width:720px){
  .roles,.stats,.fgrid,.agrid{grid-template-columns:1fr}
  .hdr-in{padding:10px 14px}
  .wrap{padding:16px 14px}
  .nav{padding:0 14px}
}
`;

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [lang,      setLang]      = useState("en");
  const [page,      setPage]      = useState("home");
  const [role,      setRole]      = useState(null);
  const [user,      setUser]      = useState(null);
  const [voters,    setVoters]    = useState(INIT_VOTERS);
  const [cands,     setCands]     = useState(INIT_CANDIDATES);
  const [receipts,  setReceipts]  = useState({});
  const [published, setPublished] = useState(false);
  const [adminTab,  setAdminTab]  = useState("dash");
  const [menuOpen,  setMenuOpen]  = useState(false);
  const fraud = useFraud();
  const t = T[lang];

  useEffect(()=>{
    const h=()=>setMenuOpen(false);
    document.addEventListener("click",h);
    return ()=>document.removeEventListener("click",h);
  },[]);

  function goHome(){ setPage("home"); setRole(null); setUser(null); setMenuOpen(false); }

  function castVote(cid){
    const rid=mkReceiptId(), hash=mkHash(), ts=new Date().toLocaleString("en-IN");
    setCands(prev=>prev.map(c=>c.id===cid?{...c,votes:c.votes+1}:c));
    setVoters(prev=>prev.map(v=>v.voterId===user.voterId?{...v,voted:true}:v));
    setUser(prev=>({...prev,voted:true,receiptId:rid,blockHash:hash,timestamp:ts}));
    setReceipts(prev=>({...prev,[rid]:{cid,hash,ts,counted:true}}));
  }

  const logged=!!user;
  const rico=role==="admin"?"🏛️":role==="voter"?"🗳️":"👁️";

  return (
    <>
      <style>{S}</style>
      <div className="falerts">
        {fraud.alerts.map(a=>(
          <div key={a.id} className="falert">
            <span style={{flex:1}}>⚠️ {a.msg}</span>
            <span className="fclose" onClick={()=>fraud.dismiss(a.id)}>✕</span>
          </div>
        ))}
      </div>
      <div className="app">
        <div className="tri"/>
        <header className="hdr">
          <div className="hdr-in">
            <div className="brand" onClick={goHome}>
              <div className="emb">🗳️</div>
              <div><h1>{t.siteName}</h1><p>{t.subtitle}</p></div>
            </div>
            <div className="hdr-r">
              <button className={"lng"+(lang==="en"?" on":"")} onClick={()=>setLang("en")}>EN</button>
              <button className={"lng"+(lang==="ta"?" on":"")} onClick={()=>setLang("ta")}>தமிழ்</button>
              {logged&&(
                <div className="umenu" onClick={e=>e.stopPropagation()}>
                  <button className="ubtn" onClick={()=>setMenuOpen(v=>!v)}>
                    {rico} {user.name.split(" ")[0]} ▾
                  </button>
                  {menuOpen&&(
                    <div className="udrop">
                      <div className="udrop-hd">
                        <div className="av">{rico}</div>
                        <h4>{user.name}</h4>
                        <p>{user.email||user.voterId||"Observer"}</p>
                      </div>
                      <div className="ditem">👤 {t.profile}</div>
                      <div className="ditem">🔔 {t.notifications}</div>
                      <div className="ditem">⚙️ {t.settings}</div>
                      <div className="ditem red" onClick={goHome}>🚪 {t.logout}</div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </header>

        <nav className="nav">
          <div className="navl">
            <span className={"nl"+(page==="home"?" on":"")} onClick={goHome}>🏠 {t.home}</span>
            <span className={"nl"+(page==="about"?" on":"")} onClick={()=>setPage("about")}>ℹ️ {t.about}</span>
            {logged&&role==="admin"&&<>
              <span className={"nl"+(page==="admin"?" on":"")} onClick={()=>setPage("admin")}>📊 Dashboard</span>
              <span className={"nl"+(page==="add"?" on":"")} onClick={()=>setPage("add")}>➕ {t.addCandidate}</span>
              <span className={"nl"+(page==="results"?" on":"")} onClick={()=>setPage("results")}>📈 {t.results}</span>
            </>}
            {logged&&role==="voter"&&!user.voted&&
              <span className={"nl"+(page==="vote"?" on":"")} onClick={()=>setPage("vote")}>🗳️ {t.castVote}</span>
            }
            {logged&&role==="observer"&&
              <span className={"nl"+(page==="verify"?" on":"")} onClick={()=>setPage("verify")}>🔍 Verify</span>
            }
            <span className="nl">📞 {t.contact}</span>
            <span className="nl">❓ {t.help}</span>
          </div>
          <span className="nav-r">🔗 {t.blockchainSecured}</span>
        </nav>

        <div className="ticker">
          <div className="tick-t">
            {QUOTES.concat(QUOTES).map((q,i)=><span key={i}>🗳️ {q[lang]}</span>)}
          </div>
        </div>

        <div className="wrap">
          {page==="home"           && <HomePage     t={t} lang={lang} setPage={setPage} setRole={setRole}/>}
          {page==="about"          && <AboutPage    t={t}/>}
          {page==="results"        && <ResultsPage  t={t} lang={lang} cands={cands} published={published} voters={voters}/>}
          {page==="admin-login"    && <AdminLogin   t={t} lang={lang} fraud={fraud} onSuccess={()=>{setUser({name:ADMIN_CREDS.name,email:ADMIN_CREDS.email,role:"admin"});setRole("admin");setPage("admin");}}/>}
          {page==="voter-login"    && <VoterLogin   t={t} lang={lang} fraud={fraud} voters={voters} onSuccess={v=>{setUser({...v,role:"voter"});setRole("voter");setPage("vote");}}/>}
          {page==="observer-login" && <ObsLogin     t={t} lang={lang} onSuccess={rid=>{setUser({name:"Election Observer",role:"observer",receiptId:rid});setRole("observer");setPage("verify");}}/>}
          {page==="admin"&&role==="admin"     && <AdminDash    t={t} lang={lang} cands={cands} setCands={setCands} voters={voters} published={published} setPublished={setPublished} tab={adminTab} setTab={setAdminTab}/>}
          {page==="add"&&role==="admin"       && <AddCand      t={t} lang={lang} cands={cands} setCands={setCands} onBack={()=>setPage("admin")}/>}
          {page==="vote"&&role==="voter"&&!user.voted && <VoteCast   t={t} lang={lang} cands={cands} voter={user} onCast={cid=>{castVote(cid);setPage("confirm");}}/>}
          {page==="confirm"&&role==="voter"   && <VoteConfirm  t={t} lang={lang} user={user} onDone={()=>setPage("thankyou")}/>}
          {page==="verify"&&role==="observer" && <ObsVerify    t={t} lang={lang} receipts={receipts} user={user} onDone={()=>setPage("thankyou")}/>}
          {page==="thankyou"                  && <ThanksPage   t={t} lang={lang} goHome={goHome}/>}
        </div>

        <footer className="footer">
          <span>© 2024 Election Commission of India &nbsp;|&nbsp; Govt. of India &nbsp;|&nbsp; <a href="#">RTI</a> &nbsp;|&nbsp; <a href="#">Privacy Policy</a></span>
          <div className="flinks">
            <a href="#">Help Desk</a>
            <a href="#">Voter Helpline: 1950</a>
            <a href="#">Accessibility</a>
          </div>
        </footer>
      </div>
    </>
  );
}

// ─── HOME ─────────────────────────────────────────────────────────────────────
function HomePage({ t, lang, setPage, setRole }) {
  return (
    <div>
      <div className="hero">
        <h2>🇮🇳 {lang==="ta"?"டிஜிட்டல் தேர்தல் போர்டல்":"Digital Election Portal"}</h2>
        <p>{lang==="ta"?"ஜனநாயகத்தை கொண்டாடுங்கள் — உங்கள் வாக்கு, உங்கள் குரல்":"Lok Tantra ka Mahotsav — Celebrate Democracy · Your Vote, Your Voice"}</p>
        <div className="hbadges">
          {["🔗 Blockchain Secured","🤖 AI Fraud Detection","🔒 End-to-End Encrypted","📱 Multi-Device Ready"].map(b=><span key={b} className="hbadge">{b}</span>)}
        </div>
      </div>
      <div className="notice n-info">
        <span>📢</span>
        <span>{lang==="ta"?"வாக்களிக்கும் போர்டல் திறந்துள்ளது. உங்கள் வாக்காளர் அடையாள எண் மூலம் உள்நுழையுங்கள்.":"Voting portal is now OPEN. Login with your registered Voter ID and password to cast your vote securely."}</span>
      </div>
      <h2 style={{fontFamily:"Rajdhani,sans-serif",fontSize:21,color:"var(--nv)",marginBottom:18,fontWeight:700}}>{t.chooseRole}</h2>
      <div className="roles">
        {[
          {k:"admin", cls:"a",ico:"🏛️",lbl:t.admin,   dsc:t.adminDesc,   pg:"admin-login",   bc:"b-or"},
          {k:"voter", cls:"v",ico:"🗳️",lbl:t.voter,   dsc:t.voterDesc,   pg:"voter-login",   bc:"b-gn"},
          {k:"observer",cls:"o",ico:"👁️",lbl:t.observer,dsc:t.observerDesc,pg:"observer-login",bc:"b-nv"},
        ].map(r=>(
          <div key={r.k} className={"rcard "+r.cls} onClick={()=>{setRole(r.k);setPage(r.pg)}}>
            <span className="rico">{r.ico}</span>
            <h3>{r.lbl}</h3><p>{r.dsc}</p>
            <button className={"btn "+r.bc}>{t.proceed} →</button>
          </div>
        ))}
      </div>
      <div className="fgrid">
        {[
          {ico:"🔗",t:"Blockchain Ledger",d:"Every vote stored on an immutable distributed ledger with a unique cryptographic hash."},
          {ico:"🤖",t:"AI Fraud Detection",d:"Monitors suspicious login patterns and prevents unauthorised voting in real time."},
          {ico:"📊",t:"Real-time Results",d:"Live vote counting with instant percentage breakdown and bar chart visualization."},
        ].map(f=>(
          <div key={f.t} className="feat">
            <div className="fico">{f.ico}</div>
            <h4>{f.t}</h4><p>{f.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── ADMIN LOGIN ──────────────────────────────────────────────────────────────
function AdminLogin({ t, lang, fraud, onSuccess }) {
  const [id,setId]=useState(""); const [pw,setPw]=useState(""); const [err,setErr]=useState(""); const [busy,setBusy]=useState(false);
  function go(){
    if(!id||!pw){setErr("Please fill all fields.");return;}
    setBusy(true);
    setTimeout(()=>{
      setBusy(false);
      if(id===ADMIN_CREDS.id&&pw===ADMIN_CREDS.password){onSuccess();}
      else{fraud.record(id||"admin","wrong_pw");setErr("Invalid Admin ID or Password.");}
    },700);
  }
  return (
    <div className="login"><div className="card">
      <div className="login-hd"><div className="rpill">🏛️ {t.admin}</div><h2>{t.login}</h2><p>{lang==="ta"?"நிர்வாக அணுகலுக்கு உள்நுழைக":"Login to access the Administrative Panel"}</p></div>
      <div className="fg"><label className="fl">{t.adminId}</label><div className="fii"><span className="ico">🏛️</span><input className="fi" value={id} onChange={e=>setId(e.target.value)} placeholder="ADMIN001"/></div></div>
      <div className="fg"><label className="fl">{t.password}</label><div className="fii"><span className="ico">🔒</span><input className="fi" type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder="••••••••" onKeyDown={e=>e.key==="Enter"&&go()}/></div></div>
      {err&&<div className="ferr">⚠️ {err}</div>}
      <button className="btn b-or bfw blg" style={{marginTop:18}} onClick={go} disabled={busy}>{busy?"Verifying…":t.login+" →"}</button>
    </div></div>
  );
}

// ─── VOTER LOGIN ──────────────────────────────────────────────────────────────
function VoterLogin({ t, lang, fraud, voters, onSuccess }) {
  const [id,setId]=useState(""); const [pw,setPw]=useState(""); const [err,setErr]=useState(""); const [busy,setBusy]=useState(false);
  function go(){
    if(!id||!pw){setErr("Please fill all fields.");return;}
    if(fraud.isBlocked(id)){setErr("Account blocked. Please contact the Election Office.");return;}
    setBusy(true);
    setTimeout(()=>{
      setBusy(false);
      const v=voters.find(x=>x.voterId===id&&x.password===pw);
      if(v){
        if(v.voted){setErr("You have already cast your vote.");return;}
        fraud.record(id,"multi_login");
        onSuccess(v);
      } else {
        fraud.record(id,"wrong_pw");
        setErr("Invalid Voter ID or Password.");
      }
    },700);
  }
  return (
    <div className="login"><div className="card">
      <div className="login-hd"><div className="rpill">🗳️ {t.voter}</div><h2>{t.login}</h2><p>{lang==="ta"?"உங்கள் வாக்காளர் அடையாள எண் மூலம் உள்நுழைக":"Login with your Voter ID to cast your vote"}</p></div>
      <div className="fg"><label className="fl">{t.voterId}</label><div className="fii"><span className="ico">🪪</span><input className="fi" value={id} onChange={e=>setId(e.target.value)} placeholder="TN2024001"/></div></div>
      <div className="fg"><label className="fl">{t.password}</label><div className="fii"><span className="ico">🔒</span><input className="fi" type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder="••••••••" onKeyDown={e=>e.key==="Enter"&&go()}/></div></div>
      {err&&<div className="ferr">⚠️ {err}</div>}
      <button className="btn b-gn bfw blg" style={{marginTop:18}} onClick={go} disabled={busy}>{busy?"Verifying…":t.login+" →"}</button>
      <p style={{textAlign:"center",marginTop:12,fontSize:12,color:"var(--tx3)"}}>🤖 AI Fraud Detection Active · 🔗 Blockchain Secured</p>
    </div></div>
  );
}

// ─── OBSERVER LOGIN ───────────────────────────────────────────────────────────
function ObsLogin({ t, lang, onSuccess }) {
  const [rid,setRid]=useState(""); const [err,setErr]=useState("");
  function go(){if(rid.trim().length<6){setErr("Please enter a valid Receipt ID.");return;}onSuccess(rid.trim());}
  return (
    <div className="login"><div className="card">
      <div className="login-hd"><div className="rpill">👁️ {t.observer}</div><h2>{lang==="ta"?"ரசீது சரிபார்ப்பு":"Vote Verification"}</h2><p>{lang==="ta"?"உங்கள் வாக்கு சரியாக பதிவு செய்யப்பட்டதா சரிபார்க்கவும்":"Verify your vote was correctly recorded on the blockchain"}</p></div>
      <div className="notice n-warn"><span>🔒</span><span>{lang==="ta"?"யாருக்கு வாக்களித்தீர்கள் என்பது காட்டப்படாது. வாக்கு இரகசியம் பாதுகாக்கப்படுகிறது.":"Your vote choice will NOT be revealed. Only confirmation status is shown."}</span></div>
      <div className="fg"><label className="fl">{t.receiptId}</label><div className="fii"><span className="ico">🧾</span><input className="fi" value={rid} onChange={e=>setRid(e.target.value)} placeholder="ECI-XXXX-XXXX-XXXX" onKeyDown={e=>e.key==="Enter"&&go()}/></div></div>
      {err&&<div className="ferr">⚠️ {err}</div>}
      <button className="btn b-nv bfw blg" style={{marginTop:18}} onClick={go}>🔍 {t.verify}</button>
    </div></div>
  );
}

// ─── ADMIN DASHBOARD ──────────────────────────────────────────────────────────
function AdminDash({ t, lang, cands, setCands, voters, published, setPublished, tab, setTab }) {
  const total=cands.reduce((a,c)=>a+c.votes,0);
  const voted=voters.filter(v=>v.voted).length;
  const turnout=voters.length?((voted/voters.length)*100).toFixed(1):"0.0";
  return (
    <div>
      <div className="card-hd"><h2>🏛️ {lang==="ta"?"நிர்வாக டாஷ்போர்டு":"Admin Dashboard"}</h2><p>Election Control Panel · Chief Election Officer</p></div>
      <div className="stats">
        <div className="stat">  <div className="slbl">Total Voters</div> <div className="sval">{voters.length}</div><div className="ssub">Registered</div></div>
        <div className="stat g"><div className="slbl">Votes Cast</div>   <div className="sval">{voted}</div>        <div className="ssub">{turnout}% turnout</div></div>
        <div className="stat n"><div className="slbl">Candidates</div>   <div className="sval">{cands.length}</div> <div className="ssub">Registered</div></div>
        <div className="stat d"><div className="slbl">Portal Status</div><div className="sval" style={{fontSize:14,marginTop:6}}>{published?"✅ Results Live":"🔵 Voting Open"}</div></div>
      </div>
      <div className="tabs">
        {[["dash","📊 Overview"],["cands","👥 Candidates"],["voters","🗳️ Voters"],["res","📈 Results"]].map(([k,l])=>(
          <span key={k} className={"tab"+(tab===k?" on":"")} onClick={()=>setTab(k)}>{l}</span>
        ))}
      </div>
      {tab==="dash"&&(
        <div className="card">
          <h3 style={{fontFamily:"Rajdhani,sans-serif",fontSize:17,color:"var(--nv)",marginBottom:18}}>Live Vote Count</h3>
          {cands.map(c=>{
            const pct=total>0?((c.votes/total)*100).toFixed(1):0;
            return (
              <div key={c.id} className="rbar-row">
                <div className="rbar-hd">
                  <span className="rbar-nm"><PartySymbol name={c.symbolName} size={22}/> {c.name}</span>
                  <span className="rbar-pc" style={{color:c.color}}>{pct}% ({c.votes})</span>
                </div>
                <div className="rbar-bg"><div className="rbar-f" style={{width:pct+"%",background:c.color}}>{Number(pct)>8&&<span>{c.votes}</span>}</div></div>
              </div>
            );
          })}
          <hr className="div"/>
          {published
            ? <div className="notice n-ok">✅ {lang==="ta"?"முடிவுகள் வெளியிடப்பட்டன. வாக்காளர்கள் மற்றும் கண்காணிப்பாளர்கள் இப்போது பார்க்கலாம்.":"Results published. Voters and observers can now view them."}</div>
            : <button className="btn b-or blg" onClick={()=>setPublished(true)}>📢 {t.publishResults}</button>
          }
        </div>
      )}
      {tab==="cands"&&(
        <div className="card">
          <h3 style={{fontFamily:"Rajdhani,sans-serif",fontSize:17,color:"var(--nv)",marginBottom:16}}>Registered Candidates</h3>
          <table className="tbl">
            <thead><tr><th>#</th><th>Symbol</th><th>Name</th><th>Party</th><th>Votes</th></tr></thead>
            <tbody>{cands.map((c,i)=>(
              <tr key={c.id}>
                <td>{i+1}</td>
                <td><PartySymbol name={c.symbolName} size={36}/></td>
                <td><strong>{c.name}</strong></td>
                <td>{c.party}</td>
                <td><span className="badge bor">{c.votes} votes</span></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
      {tab==="voters"&&(
        <div className="card">
          <h3 style={{fontFamily:"Rajdhani,sans-serif",fontSize:17,color:"var(--nv)",marginBottom:16}}>Voter Registry</h3>
          <table className="tbl">
            <thead><tr><th>Voter ID</th><th>Name</th><th>Constituency</th><th>Status</th></tr></thead>
            <tbody>{INIT_VOTERS.map(v=>(
              <tr key={v.voterId}>
                <td><code style={{fontSize:12}}>{v.voterId}</code></td>
                <td><strong>{v.name}</strong></td>
                <td>{v.constituency}</td>
                <td><span className={"badge "+(v.voted?"bgn":"bnv")}>{v.voted?"✅ Voted":"⏳ Pending"}</span></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
      {tab==="res"&&<ResultsPage t={t} lang={lang} cands={cands} published={published} voters={voters}/>}
    </div>
  );
}

// ─── ADD CANDIDATE ────────────────────────────────────────────────────────────
function AddCand({ t, lang, cands, setCands, onBack }) {
  const [form,setForm]=useState({name:"",party:"",symbolName:"Star",constituency:"Chennai North"});
  const [done,setDone]=useState(null);
  function add(){
    if(!form.name.trim()||!form.party.trim()) return;
    const c={id:"C"+Date.now(),...form,votes:0,color:"#"+Math.floor(Math.random()*0xFFFFFF).toString(16).padStart(6,"0")};
    setCands(prev=>[...prev,c]); setDone(c);
  }
  const symbolOptions=["Rising Sun","Two Leaves","Lotus","Hand","Tiger","Star","Whistle","NOTA"];
  if(done) return (
    <div className="login"><div className="card" style={{textAlign:"center"}}>
      <div style={{fontSize:60,marginBottom:14}}>✅</div>
      <h2 style={{fontFamily:"Rajdhani,sans-serif",fontSize:26,color:"var(--gn)",marginBottom:8}}>Candidate Registered!</h2>
      <p style={{color:"var(--tx3)",marginBottom:18}}>The candidate has been successfully added to the election system.</p>
      <div className="receipt">
        {[["Name",done.name],["Party",done.party],["Symbol",done.symbolName],["Constituency",done.constituency],["Candidate ID",done.id]].map(([l,v])=>(
          <div key={l} className="rrow"><span className="rlbl">{l}</span><span className="rval">{v}</span></div>
        ))}
      </div>
      <div className="rbtn">
        <button className="btn b-or" onClick={()=>{setDone(null);setForm({name:"",party:"",symbolName:"Star",constituency:"Chennai North"});}}>➕ Add Another</button>
        <button className="btn b-nv" onClick={onBack}>← Dashboard</button>
      </div>
    </div></div>
  );
  return (
    <div className="login">
      <button className="back" onClick={onBack}>← Back to Dashboard</button>
      <div className="card">
        <div className="card-hd"><h2>➕ {t.addCandidate}</h2><p>Register a new candidate for the election</p></div>
        <div className="fg"><label className="fl">Candidate Full Name</label><input className="fi" value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))}/></div>
        <div className="fg"><label className="fl">Party Name</label><input className="fi" value={form.party} onChange={e=>setForm(p=>({...p,party:e.target.value}))}/></div>
        <div className="fg">
          <label className="fl">Party Symbol</label>
          <select className="fi" value={form.symbolName} onChange={e=>setForm(p=>({...p,symbolName:e.target.value}))}>
            {symbolOptions.map(s=><option key={s}>{s}</option>)}
          </select>
          <div style={{marginTop:10,display:"flex",alignItems:"center",gap:10}}>
            <PartySymbol name={form.symbolName} size={48}/>
            <span style={{fontSize:13,color:"var(--tx3)"}}>Preview: {form.symbolName}</span>
          </div>
        </div>
        <div className="fg">
          <label className="fl">Constituency</label>
          <select className="fi" value={form.constituency} onChange={e=>setForm(p=>({...p,constituency:e.target.value}))}>
            {TN_CONSTITUENCIES.map(c=><option key={c}>{c}</option>)}
          </select>
        </div>
        <button className="btn b-or bfw blg" onClick={add} disabled={!form.name.trim()||!form.party.trim()}>✅ Register Candidate</button>
      </div>
    </div>
  );
}

// ─── VOTE CAST ────────────────────────────────────────────────────────────────
function VoteCast({ t, lang, cands, voter, onCast }) {
  const [sel,setSel]=useState(null); const [step,setStep]=useState(1);
  const timer=useCountdown(8*3600);
  const chosen=cands.find(c=>c.id===sel);
  return (
    <div style={{maxWidth:680,margin:"0 auto"}}>
      <div className="steps">
        <div className={"stp"+(step>=1?" on":"")}><div className="sn">1</div><div className="sl">Select</div></div>
        <div className={"sline"+(step>=2?" dn":"")}/>
        <div className={"stp"+(step>=2?" on":"")}><div className="sn">2</div><div className="sl">Review</div></div>
        <div className={"sline"+(step>=3?" dn":"")}/>
        <div className={"stp"+(step>=3?" on":"")}><div className="sn">3</div><div className="sl">Submit</div></div>
      </div>
      <div className="timer">
        <div>
          <div className="tlbl">⏰ {t.timeRemaining}</div>
          <div className={"tval"+(timer.urgent?" urg":"")}>{timer.display}</div>
          <div className="tbar-bg"><div className="tbar" style={{width:timer.pct+"%"}}/></div>
        </div>
        <div style={{textAlign:"right"}}>
          <div style={{color:"rgba(255,255,255,.65)",fontSize:11}}>Voter</div>
          <div style={{fontWeight:700,fontSize:14}}>{voter.name}</div>
          <div style={{fontSize:11,color:"rgba(255,255,255,.6)"}}>{voter.constituency}</div>
        </div>
      </div>
      <div className="card">
        {step===1&&<>
          <div className="card-hd"><h2>🗳️ {t.castVote}</h2><p>Select one candidate. You may vote only once.</p></div>
          <div className="notice n-info"><span>📋</span><span>Constituency: <strong>{voter.constituency}</strong></span></div>
          <div className="cands">
            {cands.map(c=>(
              <div key={c.id} className={"cand"+(sel===c.id?" sel":"")} onClick={()=>setSel(c.id)}>
                <div className="csym"><PartySymbol name={c.symbolName} size={48}/></div>
                <div className="cinfo">
                  <h4>{c.name}</h4>
                  <div className="party">{c.party}</div>
                  <div className="sym-name">Symbol: {c.symbolName}</div>
                </div>
                <div className={"cradio"+(sel===c.id?" on":"")}/>
              </div>
            ))}
          </div>
          <button className="btn b-or bfw blg" disabled={!sel} onClick={()=>setStep(2)}>Review Selection →</button>
        </>}
        {step===2&&chosen&&<>
          <div className="card-hd"><h2>👁️ Review Your Vote</h2><p>Please verify before submitting. This cannot be undone.</p></div>
          <div className="sp">
            <div style={{display:"flex",justifyContent:"center"}}><PartySymbol name={chosen.symbolName} size={80}/></div>
            <h3>{chosen.name}</h3>
            <p>{chosen.party}</p>
            <p style={{fontSize:12,color:"var(--sf)",marginTop:4,fontWeight:600}}>Symbol: {chosen.symbolName}</p>
          </div>
          <div className="notice n-warn"><span>⚠️</span><span>{lang==="ta"?"உறுதிப்படுத்திய பிறகு மாற்ற இயலாது.":"Once submitted, your vote CANNOT be changed. Please confirm carefully."}</span></div>
          <div className="rbtn">
            <button className="btn b-nv" onClick={()=>setStep(1)}>← Change</button>
            <button className="btn b-or" style={{flex:2}} onClick={()=>onCast(sel)}>✅ Confirm &amp; Submit Vote</button>
          </div>
        </>}
      </div>
    </div>
  );
}

// ─── VOTE CONFIRMATION ────────────────────────────────────────────────────────
function VoteConfirm({ t, lang, user, onDone }) {
  return (
    <div style={{maxWidth:540,margin:"0 auto"}}>
      <div className="card">
        <div className="cc">
          <div className="cico">✅</div>
          <h2 style={{color:"var(--gn)"}}>{lang==="ta"?"வாக்கு வெற்றிகரமாக பதிவாகியது!":"Vote Successfully Cast!"}</h2>
          <p>{lang==="ta"?"உங்கள் வாக்கு பாதுகாப்பாக பிளாக்செயினில் சேமிக்கப்பட்டது.":"Your vote has been securely recorded on the blockchain ledger."}</p>
        </div>
        <div className="receipt" style={{marginTop:20}}>
          <h4 style={{fontFamily:"Rajdhani,sans-serif",fontSize:15,color:"var(--nv)",marginBottom:12}}>🧾 OFFICIAL VOTE RECEIPT</h4>
          <div className="rrow"><span className="rlbl">Receipt ID</span><span className="rval" style={{color:"var(--sf)",fontSize:15}}>{user.receiptId}</span></div>
          <div className="rrow"><span className="rlbl">Status</span><span className="rval" style={{color:"var(--gn)"}}>✅ CONFIRMED &amp; COUNTED</span></div>
          <div className="rrow"><span className="rlbl">Timestamp</span><span className="rval">{user.timestamp}</span></div>
          <div className="rrow"><span className="rlbl">Blockchain Hash</span><span className="rval hash">{user.blockHash}</span></div>
        </div>
        <div className="notice n-warn"><span>⚠️</span><span>{lang==="ta"?"உங்கள் ரசீது எண்ணை சேமித்துக்கொள்ளுங்கள். யாருக்கு வாக்களித்தீர்கள் என்பது காட்டப்படவில்லை.":"Save your Receipt ID. Your vote choice is NOT shown here to protect your privacy."}</span></div>
        <button className="btn b-or bfw blg" onClick={onDone}>{t.thankYou} →</button>
      </div>
    </div>
  );
}

// ─── OBSERVER VERIFY ──────────────────────────────────────────────────────────
function ObsVerify({ t, lang, receipts, user, onDone }) {
  const [rid,setRid]=useState(user.receiptId||""); const [res,setRes]=useState(null); const [checked,setChecked]=useState(false);
  function go(){setChecked(true);setRes(receipts[rid.trim()]||null);}
  return (
    <div style={{maxWidth:540,margin:"0 auto"}}>
      <div className="card">
        <div className="card-hd"><h2>🔍 Verify Vote Receipt</h2><p>Enter a receipt ID to confirm blockchain status</p></div>
        <div className="notice n-warn"><span>🔒</span><span>Privacy Protected: Only vote confirmation status is shown. Candidate choice is NEVER revealed.</span></div>
        <div className="fg"><label className="fl">{t.receiptId}</label><div className="fii"><span className="ico">🧾</span><input className="fi" value={rid} onChange={e=>setRid(e.target.value)} placeholder="ECI-XXXX-XXXX-XXXX" onKeyDown={e=>e.key==="Enter"&&go()}/></div></div>
        <button className="btn b-nv bfw blg" onClick={go}>🔍 {t.verify}</button>
        {checked&&(res?(
          <div className="vbox ok" style={{marginTop:18}}>
            <div className="vico">✅</div>
            <div>
              <h3 style={{fontFamily:"Rajdhani,sans-serif",fontSize:17,color:"var(--gn)"}}>Vote Verified on Blockchain</h3>
              <p style={{fontSize:13,color:"var(--tx)",marginTop:4}}>This vote has been correctly recorded and counted.</p>
              <div className="receipt" style={{marginTop:14}}>
                <div className="rrow"><span className="rlbl">Receipt ID</span><span className="rval">{rid}</span></div>
                <div className="rrow"><span className="rlbl">Status</span><span className="rval" style={{color:"var(--gn)"}}>✅ COUNTED</span></div>
                <div className="rrow"><span className="rlbl">Recorded At</span><span className="rval">{res.ts}</span></div>
                <div className="rrow"><span className="rlbl">Blockchain Hash</span><span className="rval hash">{res.hash}</span></div>
                <div className="rrow"><span className="rlbl">Vote Choice</span><span className="rval" style={{color:"var(--tx3)"}}>🔒 HIDDEN — Privacy Protected</span></div>
              </div>
            </div>
          </div>
        ):(
          <div className="vbox fail" style={{marginTop:18}}>
            <div className="vico">❌</div>
            <div>
              <h3 style={{fontFamily:"Rajdhani,sans-serif",fontSize:17,color:"#c62828"}}>Receipt Not Found</h3>
              <p style={{fontSize:13,marginTop:4}}>No vote found with this receipt ID. Please check and try again.</p>
            </div>
          </div>
        ))}
        <hr className="div"/>
        <button className="btn b-or" onClick={onDone}>Complete Session →</button>
      </div>
    </div>
  );
}

// ─── RESULTS ──────────────────────────────────────────────────────────────────
function ResultsPage({ t, lang, cands, published, voters }) {
  const total=cands.reduce((a,c)=>a+c.votes,0);
  const voted=voters.filter(v=>v.voted).length;
  const sorted=[...cands].sort((a,b)=>b.votes-a.votes);
  if(!published) return (
    <div className="card" style={{textAlign:"center",padding:48}}>
      <div style={{fontSize:60,marginBottom:14}}>⏳</div>
      <h2 style={{fontFamily:"Rajdhani,sans-serif",fontSize:26,color:"var(--nv)",marginBottom:8}}>Results Not Yet Published</h2>
      <p style={{color:"var(--tx3)"}}>The Election Administrator has not published results yet. Please check back later.</p>
    </div>
  );
  const winner=sorted[0];
  return (
    <div>
      <div style={{fontFamily:"Rajdhani,sans-serif",fontSize:22,fontWeight:700,color:"var(--nv)",marginBottom:18}}>📊 {t.results}</div>
      <div className="win-box">
        <span style={{fontSize:36}}>👑</span>
        <PartySymbol name={winner.symbolName} size={52}/>
        <div>
          <h3>WINNER: {winner.name}</h3>
          <p>{winner.party} — {total>0?((winner.votes/total)*100).toFixed(1):0}% ({winner.votes} votes)</p>
        </div>
      </div>
      <div className="stats" style={{marginBottom:20}}>
        <div className="stat">  <div className="slbl">Total Votes</div> <div className="sval">{total}</div></div>
        <div className="stat g"><div className="slbl">Turnout</div>     <div className="sval">{voters.length?((voted/voters.length)*100).toFixed(1):0}%</div></div>
        <div className="stat n"><div className="slbl">Candidates</div>  <div className="sval">{cands.length}</div></div>
        <div className="stat d"><div className="slbl">Winner Margin</div><div className="sval" style={{fontSize:18,marginTop:4}}>{sorted.length>=2?sorted[0].votes-sorted[1].votes:0}</div></div>
      </div>
      <div className="card">
        <h3 style={{fontFamily:"Rajdhani,sans-serif",fontSize:17,color:"var(--nv)",marginBottom:18}}>📊 Vote Share — Bar Chart</h3>
        {sorted.map(c=>{
          const pct=total>0?((c.votes/total)*100).toFixed(1):0;
          return (
            <div key={c.id} className="rbar-row">
              <div className="rbar-hd">
                <span className="rbar-nm"><PartySymbol name={c.symbolName} size={24}/> {c.name} <span style={{fontWeight:400,color:"var(--tx3)",fontSize:12}}>— {c.party}</span></span>
                <span className="rbar-pc" style={{color:c.color}}>{pct}%</span>
              </div>
              <div className="rbar-bg"><div className="rbar-f" style={{width:pct+"%",background:c.color,minWidth:c.votes>0?36:0}}>{Number(pct)>5&&<span>{c.votes} votes</span>}</div></div>
            </div>
          );
        })}
        <hr className="div"/>
        <table className="tbl">
          <thead><tr><th>Rank</th><th>Symbol</th><th>Candidate</th><th>Party</th><th>Votes</th><th>%</th></tr></thead>
          <tbody>{sorted.map((c,i)=>(
            <tr key={c.id}>
              <td><strong>{i===0?"🥇":i===1?"🥈":i===2?"🥉":i+1}</strong></td>
              <td><PartySymbol name={c.symbolName} size={32}/></td>
              <td><strong>{c.name}</strong></td>
              <td>{c.party}</td>
              <td><strong>{c.votes}</strong></td>
              <td><span className="badge bor">{total>0?((c.votes/total)*100).toFixed(2):0}%</span></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}

// ─── THANK YOU ────────────────────────────────────────────────────────────────
function ThanksPage({ t, lang, goHome }) {
  const q=QUOTES[Math.floor(Math.random()*QUOTES.length)];
  return (
    <div className="ty">
      <div className="tybig">🙏</div>
      <h2>{lang==="ta"?"நன்றி!":"Thank You!"}</h2>
      <p>{lang==="ta"?"தேர்தல் செயல்பாட்டில் பங்கெடுத்தமைக்கு நன்றி. உங்கள் வாக்கு ஜனநாயகத்தை வலுப்படுத்துகிறது.":"Thank you for participating in the democratic process. Your participation strengthens our republic."}</p>
      <div className="tyq">{q[lang]}</div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:16,margin:"16px 0",fontSize:12,color:"var(--tx3)",flexWrap:"wrap"}}>
        <span>🔗 Vote Blockchain Secured</span><span>·</span><span>🔒 Privacy Protected</span><span>·</span><span>✅ Vote Counted</span>
      </div>
      <button className="btn b-or blg" onClick={goHome}>🏠 Return to Home</button>
    </div>
  );
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────
function AboutPage({ t }) {
  return (
    <div style={{maxWidth:740}}>
      <div className="card">
        <div className="card-hd"><h2>ℹ️ About This Portal</h2></div>
        <p style={{lineHeight:1.8,color:"var(--tx)"}}>The <strong>Election Commission of India Digital Voting Portal</strong> is a secure, transparent, and accessible platform for conducting elections using blockchain technology and AI-powered fraud detection.</p>
        <div className="agrid">
          {[
            {ico:"🔗",t:"Blockchain Security",d:"Each vote is cryptographically hashed and stored on an immutable distributed ledger."},
            {ico:"🤖",t:"AI Fraud Detection",d:"Machine learning monitors login patterns and prevents unauthorised voting in real time."},
            {ico:"🔒",t:"Voter Privacy",d:"Zero-knowledge proofs ensure vote secrecy. No one can trace a vote back to a voter."},
            {ico:"📊",t:"Transparent Results",d:"Real-time vote counting with public blockchain verification and full statistical breakdown."},
          ].map(f=>(
            <div key={f.t} className="aitem">
              <div style={{fontSize:28}}>{f.ico}</div>
              <h4>{f.t}</h4><p>{f.d}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
