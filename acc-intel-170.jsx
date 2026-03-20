import { useState, useMemo } from "react";

const PW = "ACC2026";
const R = {"Ken Wilson":{t:"NAMER-008",c:"#0696D7"},"Paul Buster":{t:"NAMER-009",c:"#1DB954"},"Raul Mastrapa":{t:"NAMER-011",c:"#E8912D"},"Sarah Wilkerson":{t:"NAMER-028",c:"#A855F7"}};
const SEGS = ["All","Engineering","Architecture","Owner/Operator","Construction","Government","Technology","Industrial","AEC","Survey/Geo"];
const SEG_C = {Engineering:"#0696D7",Architecture:"#A855F7","Owner/Operator":"#E8912D",Construction:"#1DB954",Government:"#64748B",Technology:"#06B6D4",Industrial:"#D97706",AEC:"#8B5CF6","Survey/Geo":"#10B981"};

// All 170 accounts: [name, rep, segment, endUserTrades]
const RAW = [
["AVI Inc.","Ken Wilson","Technology",1],["BARANY SCHMITT SUMMERS & WEAVER","Ken Wilson","Engineering",1],["BARGHAUSEN","Ken Wilson","Survey/Geo",2],["BERNARDON","Ken Wilson","Architecture",2],["BRPH Companies Inc.","Ken Wilson","Construction",4],["Barghausen Consulting Engineers","Ken Wilson","Engineering",1],["Blox Holdings, Llc","Ken Wilson","Technology",2],["Blue","Ken Wilson","AEC",12],["CORE STATES GROUP","Ken Wilson","Architecture",2],["CUHACI & PETERSON","Ken Wilson","Architecture",2],["Cajun Industries","Ken Wilson","Construction",8],["Corestates Group","Ken Wilson","AEC",1],["DBS & ASSOC ENG OF CLARKSVILLE","Ken Wilson","AEC",1],["Falcon's Beyond Global, Inc.","Ken Wilson","Technology",3],["GIATTINA FISHER AYCOCK ARCH","Ken Wilson","AEC",2],["GOODWYN MILLS & CAWOOD Inc.","Ken Wilson","Engineering",5],["GRACE HEBERT CURTIS ARCHITECTS APA","Ken Wilson","Architecture",13],["HUNT GUILLOT & ASSOCIATES","Ken Wilson","Engineering",2],["HUSSEY GAY BELL","Ken Wilson","Engineering",1],["INTERPLAN LLC","Ken Wilson","Architecture",4],["IT Dept. EMPLOYEES","Ken Wilson","Technology",1],["MCKIM & CREED","Ken Wilson","Engineering",4],["MONTGOMERY CONSULTING ENGINEER","Ken Wilson","Engineering",1],["NEILL ENGINEERING","Ken Wilson","Engineering",1],["Nv5 Global Inc.","Ken Wilson","Engineering",25],["Orcutt Winslow","Ken Wilson","Architecture",1],["RECON Management Services Inc.","Ken Wilson","Survey/Geo",3],["ROGERS LOVELOCK & FRITZ Inc.","Ken Wilson","AEC",2],["RS ARCHITECTURE LLC","Ken Wilson","Architecture",1],["SMITH REYNOLDS AND HILLS Inc.","Ken Wilson","AEC",2],["Signal Perfection, Ltd Avi-Spl","Ken Wilson","Technology",7],["Soluciones Urbanas Nolte S.A. de CV","Ken Wilson","AEC",1],["THOMAS & HUTTON ENGINEERING","Ken Wilson","Engineering",4],["TLC ENGINEERING FOR ARCHI [GP]","Ken Wilson","Engineering",1],["TTL, Inc.","Ken Wilson","Engineering",5],["Tower Eng Engineered Products","Ken Wilson","Engineering",5],["Tower Engineering Co.","Ken Wilson","Engineering",2],["Volkert & Assocs","Ken Wilson","Engineering",6],
["AMERICAN AIRLINES CTR","Paul Buster","Owner/Operator",1],["AMERICAN AIRLINES GROUP Inc.","Paul Buster","Owner/Operator",7],["AMR Inc.","Paul Buster","Industrial",1],["ARION BLUE","Paul Buster","Construction",1],["Aerial Electric","Paul Buster","Construction",1],["Arrow Engine","Paul Buster","Industrial",1],["Azimuth Energy","Paul Buster","Industrial",1],["BOWMAN ENGINEERING & CONSULTING Inc.","Paul Buster","Engineering",2],["BROWN & GAY ENGINEERS Inc. [GP]","Paul Buster","Engineering",1],["BUCKEL DESIGN GROUP","Paul Buster","Architecture",1],["BURR COMPUTER INVIROMENT","Paul Buster","Technology",5],["CITY OF HOUSTON","Paul Buster","Government",12],["COBB FENDLEY & ASSOCS","Paul Buster","Engineering",2],["CONOCO PHILLIPS","Paul Buster","Owner/Operator",6],["CROFT & ASSOCS","Paul Buster","Engineering",1],["DBR Inc.","Paul Buster","Engineering",4],["DUPLANTIS DESIGN GROUP","Paul Buster","Architecture",1],["Dpis Engineering","Paul Buster","Engineering",3],["EDMINSTER HINSHAW RUSS & ASSOCI","Paul Buster","AEC",2],["ELECTRICAL CONTRACTORS Inc.","Paul Buster","Construction",1],["ELEVATION LAND SOLUTIONS","Paul Buster","Industrial",3],["Encompass Services, LLC","Paul Buster","Construction",1],["GOREE ARCHITECTS","Paul Buster","Architecture",1],["GREINER INDS Inc.","Paul Buster","Construction",2],["HARRIS COUNTY (TX)","Paul Buster","Government",21],["HR Green Development TX, LLC","Paul Buster","Engineering",4],["IES COMMERCIAL-COMMUNICATIONS","Paul Buster","Construction",9],["IES COMMUNICATIONS, LLC","Paul Buster","Construction",4],["IES Infrastructure Solutions, LLC","Paul Buster","Construction",5],["IES Residential","Paul Buster","Construction",5],["IES Subsidiary Holdings, Inc","Paul Buster","Construction",1],["Ies Of Dade","Paul Buster","Construction",1],["KIRKSEY ARCHITECTS","Paul Buster","Architecture",1],["LANDDEV CONSULTING LLC","Paul Buster","Industrial",1],["M & S Engineering","Paul Buster","Engineering",3],["NEXT ELECTRIC Inc.","Paul Buster","Construction",3],["PBK ARCHITECTS","Paul Buster","Architecture",4],["PGAL","Paul Buster","Architecture",5],["Quiddity Engineering LLC","Paul Buster","Engineering",2],["Vulcan Materials Co.","Paul Buster","Industrial",9],["WALTER P MOORE","Paul Buster","Engineering",1],["WALTERPMOORE","Paul Buster","Engineering",5],["WARD GETZ & ASSOCIATES LLC","Paul Buster","Engineering",2],["Wake Stone Corp.","Paul Buster","Industrial",1],
["ARDURRA GROUP Inc.","Raul Mastrapa","Engineering",24],["ARQUITECTONICA INTERNATIONAL Corp.","Raul Mastrapa","AEC",4],["ASSET ENGINEERING","Raul Mastrapa","Engineering",1],["American Rail Engineers Corp.","Raul Mastrapa","Engineering",2],["Arquitectonica","Raul Mastrapa","AEC",1],["BD GOVERNORS UNIVERSITY SYSTEM OF FL","Raul Mastrapa","Government",41],["BIG RED DOG","Raul Mastrapa","Engineering",1],["BROWARD COUNTY","Raul Mastrapa","Government",18],["Base 4","Raul Mastrapa","Technology",1],["Base 4 International, Inc.","Raul Mastrapa","Technology",1],["Base 4 Technology","Raul Mastrapa","Technology",1],["Board of Governors State University System of Florida","Raul Mastrapa","Government",3],["CE Power Solution","Raul Mastrapa","Technology",9],["CSA Group","Raul Mastrapa","AEC",2],["Carnival Corp.","Raul Mastrapa","Owner/Operator",10],["Carnival House","Raul Mastrapa","Owner/Operator",4],["County of Miami Dade","Raul Mastrapa","Government",11],["Csa Holdings, Inc.","Raul Mastrapa","AEC",3],["DYCOM INDUSTRIES Inc.","Raul Mastrapa","Construction",4],["Florida Dept. of Transportation","Raul Mastrapa","Government",2],["GeoPoint Survey","Raul Mastrapa","Survey/Geo",3],["Geosyntec Consultants","Raul Mastrapa","Engineering",3],["Gonzalez Strength & Associates","Raul Mastrapa","AEC",1],["Graywolf","Raul Mastrapa","Construction",1],["INNOVATE Corp.","Raul Mastrapa","Construction",14],["J R KING ENGINEERING","Raul Mastrapa","Engineering",1],["LJA","Raul Mastrapa","Engineering",1],["LJA Engineering Inc.","Raul Mastrapa","Engineering",11],["MHK ARCHITECTURE & PLANNING","Raul Mastrapa","Architecture",6],["OBM MIAMI","Raul Mastrapa","AEC",4],["Qualus Services","Raul Mastrapa","Technology",1],["Royal Caribbean Cruises Ltd","Raul Mastrapa","Owner/Operator",5],["STATE OF FLORIDA","Raul Mastrapa","Government",122],["Tunnel Geotechnical & Railway COR","Raul Mastrapa","AEC",3],["WANTMAN GROUP Inc.","Raul Mastrapa","Engineering",4],["WK DICKSON","Raul Mastrapa","Engineering",3],["Zimmerman, Evans & Leopold","Raul Mastrapa","AEC",2],
["505 DESIGN CHARLOTTE Inc.","Sarah Wilkerson","Architecture",1],["AKWHP, LLC","Sarah Wilkerson","Technology",1],["ASSOCIATED SPACE DESIGN Inc.","Sarah Wilkerson","Architecture",2],["Ascent Engineering Group","Sarah Wilkerson","Engineering",1],["Bennett & Pless Inc.","Sarah Wilkerson","Engineering",4],["CHICK-FIL-A","Sarah Wilkerson","Owner/Operator",1],["CITY OF ATLANTA","Sarah Wilkerson","Government",12],["COOPER CARRY Inc.","Sarah Wilkerson","Architecture",1],["Chick-fil-A Inc.","Sarah Wilkerson","Owner/Operator",5],["Cooper Carry","Sarah Wilkerson","Architecture",1],["DELTA AIRLINES","Sarah Wilkerson","Owner/Operator",10],["DOLLAR GENERAL Corp.","Sarah Wilkerson","Owner/Operator",2],["DWELL DESIGN STUDIO","Sarah Wilkerson","Architecture",2],["Dwell in Design Architecture LLC","Sarah Wilkerson","Architecture",1],["EXPRESS Inc.","Sarah Wilkerson","Owner/Operator",1],["Enercon Services Inc.","Sarah Wilkerson","Engineering",2],["FEDEX","Sarah Wilkerson","Owner/Operator",35],["FEDEX EXPRESS CHILE SPA","Sarah Wilkerson","Owner/Operator",2],["FORESITE GROUP Inc. [GP]","Sarah Wilkerson","Engineering",3],["FedEx Express","Sarah Wilkerson","Owner/Operator",2],["Federal Express Corp.","Sarah Wilkerson","Owner/Operator",1],["Fedex Ground","Sarah Wilkerson","Owner/Operator",1],["Fereal Express Canada","Sarah Wilkerson","AEC",2],["GOGGANS RESIDENTIAL ARCHITECTURE LLC","Sarah Wilkerson","Architecture",1],["Goggans Architecture LLC","Sarah Wilkerson","Architecture",1],["Greenberg Farrow Arch Inc.","Sarah Wilkerson","AEC",1],["HD Supply Facilities Maintenance","Sarah Wilkerson","Construction",1],["HFW Companies","Sarah Wilkerson","Engineering",1],["HOME Inc.","Sarah Wilkerson","AEC",1],["Home Depot","Sarah Wilkerson","Owner/Operator",2],["JORDAN & SKALA ENGINEERS Inc.","Sarah Wilkerson","Engineering",2],["John Obenchain","Sarah Wilkerson","AEC",1],["Jorge Cruz","Sarah Wilkerson","AEC",2],["KLL ENTERPRISES LLC","Sarah Wilkerson","AEC",1],["LITTLE DIVERSIFIED ARCHITECT","Sarah Wilkerson","Architecture",2],["MORRIS & ASSOCIATES","Sarah Wilkerson","Engineering",1],["NEWCOMB & BOYD","Sarah Wilkerson","Engineering",1],["Pond & Co.","Sarah Wilkerson","Engineering",2],["SGA Architecture","Sarah Wilkerson","Architecture",1],["Stratus Team LLC","Sarah Wilkerson","Technology",2],["TARGET","Sarah Wilkerson","Owner/Operator",3],["THE HOME DEPOT","Sarah Wilkerson","Owner/Operator",40],["TNT MERCURIO CARGAS E ENC EXPRES S.A.","Sarah Wilkerson","AEC",1],["TVSDESIGN","Sarah Wilkerson","Architecture",3],["UNITED PARCEL SERVICE","Sarah Wilkerson","Owner/Operator",30],["WAL MART STORES Inc.","Sarah Wilkerson","Owner/Operator",18],["Walmart","Sarah Wilkerson","Owner/Operator",2],["Walmart Inc.","Sarah Wilkerson","Owner/Operator",1],["White Cap Parent, LLC","Sarah Wilkerson","Construction",12],["Wisengineers Inc.","Sarah Wilkerson","Engineering",2],["Zyscovich Architects","Sarah Wilkerson","Architecture",3]
];

const ACCTS = RAW.map(([n,r,s,tr],i) => {
  const isOwner = s==="Owner/Operator"||s==="Government";
  const isAEC = ["Engineering","Architecture","AEC","Survey/Geo"].includes(s);
  const isCon = s==="Construction";
  const tier = tr>=5||(isOwner&&tr>=3)?"Tier 1":tr>=2?"Tier 2":"Tier 3";
  const accGap = isAEC ? Math.min(100, 55 + Math.min(tr*3,30)) : isOwner ? Math.min(100, 70 + Math.min(tr,20)) : isCon ? Math.min(100, 50 + Math.min(tr*2,30)) : 40;
  return {id:i,name:n,rep:r,seg:s,trades:tr,tier,gap:accGap};
});

function Login({onLogin}){
  const[pw,setPw]=useState("");const[err,setErr]=useState(false);const[shake,setShake]=useState(false);
  const go=()=>{if(pw===PW)onLogin();else{setErr(true);setShake(true);setTimeout(()=>setShake(false),500);}};
  return(<div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"linear-gradient(145deg,#0C1821 0%,#1B2838 40%,#0C1821 100%)",fontFamily:"'Söhne',sans-serif"}}>
    <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Outfit:wght@300;400;500;600;700;800&display=swap');
    @keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
    @keyframes slideUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}`}</style>
    <div style={{width:420,padding:48,background:"rgba(12,24,33,0.95)",border:"1px solid rgba(6,150,215,0.12)",borderRadius:3,animation:shake?"shake .5s ease":undefined}}>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:6}}>
        <div style={{width:32,height:32,borderRadius:4,background:"linear-gradient(135deg,#0696D7,#00BFA5)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,color:"#fff",fontWeight:700}}>◆</div>
        <span style={{fontSize:22,fontWeight:700,color:"#E8ECEF",fontFamily:"'Outfit',sans-serif",letterSpacing:"-.5px"}}>ACC Intelligence</span>
      </div>
      <div style={{fontSize:11,color:"rgba(148,163,184,.5)",marginBottom:32,fontFamily:"'DM Mono',monospace",letterSpacing:1}}>Autodesk Construction Cloud · 170 Accounts · 4 Reps</div>
      <input type="password" value={pw} placeholder="Access Code" onChange={e=>{setPw(e.target.value);setErr(false);}} onKeyDown={e=>e.key==="Enter"&&go()}
        style={{width:"100%",padding:"14px 16px",fontSize:14,background:"rgba(27,40,56,.6)",border:`1px solid ${err?"#EF4444":"rgba(6,150,215,.2)"}`,color:"#E8ECEF",borderRadius:3,outline:"none",fontFamily:"'DM Mono',monospace",boxSizing:"border-box",letterSpacing:1}}/>
      <button onClick={go} style={{width:"100%",marginTop:14,padding:14,fontSize:13,fontWeight:600,background:"linear-gradient(135deg,rgba(6,150,215,.15),rgba(0,191,165,.1))",border:"1px solid rgba(6,150,215,.25)",color:"#0696D7",borderRadius:3,cursor:"pointer",fontFamily:"'Outfit',sans-serif",letterSpacing:1}}>Authenticate →</button>
      {err&&<div style={{marginTop:10,fontSize:11,color:"#EF4444",fontFamily:"'DM Mono',monospace"}}>✗ Invalid code</div>}
    </div></div>);
}

function Pill({children,color}){
  return <span style={{display:"inline-block",padding:"2px 7px",fontSize:9,fontWeight:600,background:`${color}18`,border:`1px solid ${color}35`,color,borderRadius:2,fontFamily:"'DM Mono',monospace"}}>{children}</span>;
}

function Row({a,idx}){
  const rc = R[a.rep]?.c||"#94A3B8";
  const sc = SEG_C[a.seg]||"#94A3B8";
  const gc = a.gap>=70?"#00BFA5":a.gap>=50?"#E8912D":"#94A3B8";
  const isAEC = ["Engineering","Architecture","AEC","Survey/Geo"].includes(a.seg);
  const isOwner = a.seg==="Owner/Operator"||a.seg==="Government";
  const isCon = a.seg==="Construction";

  const signals = [];
  if(isOwner) signals.push({t:"Owner/operator — ACC for capital project visibility",c:"#E8912D"});
  if(isAEC && a.trades>=5) signals.push({t:"High seat count — Autodesk Build + Docs bundle opp",c:"#00BFA5"});
  if(isAEC && a.trades<5) signals.push({t:"Design tools likely — ACC cloud migration path",c:"#0696D7"});
  if(isCon) signals.push({t:"Field operations — Autodesk Build for field mgmt",c:"#1DB954"});
  if(a.seg==="Government") signals.push({t:"Public sector — ACC for project transparency & compliance",c:"#64748B"});
  if(a.trades>=10) signals.push({t:`${a.trades} end-user entities — enterprise-wide deployment potential`,c:"#A855F7"});

  return(<div style={{background:"rgba(12,24,33,.4)",border:"1px solid rgba(148,163,184,.05)",borderRadius:3,marginBottom:6,borderLeft:`3px solid ${rc}`,padding:"12px 16px",transition:"all .15s",cursor:"default",animation:`slideUp .3s ease ${idx*0.01}s both`}}
    onMouseEnter={e=>e.currentTarget.style.background="rgba(6,150,215,.03)"}
    onMouseLeave={e=>e.currentTarget.style.background="rgba(12,24,33,.4)"}>
    <div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
      <span style={{fontSize:13,fontWeight:600,color:"#E8ECEF",fontFamily:"'Outfit',sans-serif",flex:1,minWidth:200}}>{a.name}</span>
      <Pill color={a.tier==="Tier 1"?"#00BFA5":a.tier==="Tier 2"?"#E8912D":"#475569"}>{a.tier}</Pill>
      <Pill color={sc}>{a.seg}</Pill>
      <span style={{fontSize:10,color:rc,fontFamily:"'DM Mono',monospace",minWidth:100}}>{a.rep}</span>
      <span style={{fontSize:10,color:"rgba(148,163,184,.4)",fontFamily:"'DM Mono',monospace",width:50,textAlign:"right"}}>{a.trades} {a.trades===1?"trade":"trades"}</span>
      <div style={{width:45,textAlign:"center"}}>
        <span style={{fontSize:16,fontWeight:700,fontFamily:"'Outfit',sans-serif",color:gc}}>{a.gap}</span>
      </div>
    </div>
    {a.tier==="Tier 1"&&<div style={{marginTop:8,display:"flex",flexWrap:"wrap",gap:4}}>
      {signals.slice(0,2).map((s,i)=><span key={i} style={{fontSize:9,padding:"4px 8px",background:`${s.c}08`,border:`1px solid ${s.c}15`,color:s.c,borderRadius:2,fontFamily:"'DM Mono',monospace"}}>{s.t}</span>)}
    </div>}
  </div>);
}

export default function App(){
  const[authed,setAuthed]=useState(false);
  const[seg,setSeg]=useState("All");
  const[rep,setRep]=useState("All");
  const[search,setSearch]=useState("");
  const[sort,setSort]=useState("gap");
  const[view,setView]=useState("list");

  const filtered=useMemo(()=>{
    let f=ACCTS.filter(a=>{
      const mSeg=seg==="All"||a.seg===seg;
      const mRep=rep==="All"||a.rep===rep;
      const mS=!search||a.name.toLowerCase().includes(search.toLowerCase());
      return mSeg&&mRep&&mS;
    });
    if(sort==="gap") f.sort((a,b)=>b.gap-a.gap);
    else if(sort==="trades") f.sort((a,b)=>b.trades-a.trades);
    else if(sort==="name") f.sort((a,b)=>a.name.localeCompare(b.name));
    else if(sort==="rep") f.sort((a,b)=>a.rep.localeCompare(b.rep)||b.gap-a.gap);
    return f;
  },[seg,rep,search,sort]);

  const stats=useMemo(()=>{
    const byRep={};const bySeg={};
    ACCTS.forEach(a=>{byRep[a.rep]=(byRep[a.rep]||0)+1;bySeg[a.seg]=(bySeg[a.seg]||0)+1;});
    return {total:ACCTS.length,tier1:ACCTS.filter(a=>a.tier==="Tier 1").length,tier2:ACCTS.filter(a=>a.tier==="Tier 2").length,
      aec:ACCTS.filter(a=>["Engineering","Architecture","AEC","Survey/Geo"].includes(a.seg)).length,
      owners:ACCTS.filter(a=>a.seg==="Owner/Operator").length,
      gov:ACCTS.filter(a=>a.seg==="Government").length,
      con:ACCTS.filter(a=>a.seg==="Construction").length,
      totalTrades:ACCTS.reduce((s,a)=>s+a.trades,0),byRep,bySeg};
  },[]);

  if(!authed)return<Login onLogin={()=>setAuthed(true)}/>;

  return(<div style={{minHeight:"100vh",background:"linear-gradient(180deg,#0C1821 0%,#1B2838 100%)",fontFamily:"'Outfit',sans-serif",color:"#E8ECEF"}}>
    <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Outfit:wght@300;400;500;600;700;800&display=swap');
    @keyframes slideUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
    *{scrollbar-width:thin;scrollbar-color:rgba(6,150,215,.12) transparent;}
    ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-thumb{background:rgba(6,150,215,.12);border-radius:3px}`}</style>

    <div style={{padding:"14px 24px",borderBottom:"1px solid rgba(148,163,184,.05)",display:"flex",alignItems:"center",justifyContent:"space-between",background:"rgba(12,24,33,.85)",backdropFilter:"blur(20px)",position:"sticky",top:0,zIndex:10,flexWrap:"wrap",gap:10}}>
      <div style={{display:"flex",alignItems:"center",gap:8}}>
        <div style={{width:26,height:26,borderRadius:4,background:"linear-gradient(135deg,#0696D7,#00BFA5)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,color:"#fff",fontWeight:700}}>◆</div>
        <span style={{fontSize:16,fontWeight:700,letterSpacing:"-.3px"}}>ACC Intelligence</span>
        <span style={{fontSize:9,color:"rgba(148,163,184,.3)",fontFamily:"'DM Mono',monospace",letterSpacing:1}}>170 ACCOUNTS · 4 REPS</span>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search..."
          style={{padding:"6px 10px",fontSize:11,background:"rgba(27,40,56,.4)",border:"1px solid rgba(148,163,184,.08)",color:"#E8ECEF",borderRadius:3,outline:"none",fontFamily:"'DM Mono',monospace",width:150}}/>
        <select value={rep} onChange={e=>setRep(e.target.value)} style={{padding:"6px 8px",fontSize:10,background:"rgba(27,40,56,.4)",border:"1px solid rgba(148,163,184,.08)",color:"#E8ECEF",borderRadius:3,fontFamily:"'DM Mono',monospace"}}>
          <option value="All">All Reps</option>
          {Object.keys(R).map(r=><option key={r} value={r}>{r} ({stats.byRep[r]})</option>)}
        </select>
        <select value={sort} onChange={e=>setSort(e.target.value)} style={{padding:"6px 8px",fontSize:10,background:"rgba(27,40,56,.4)",border:"1px solid rgba(148,163,184,.08)",color:"#E8ECEF",borderRadius:3,fontFamily:"'DM Mono',monospace"}}>
          <option value="gap">Sort: ACC Gap ↓</option>
          <option value="trades">Sort: Trades ↓</option>
          <option value="name">Sort: Name A-Z</option>
          <option value="rep">Sort: By Rep</option>
        </select>
      </div>
    </div>

    <div style={{padding:"16px 24px",maxWidth:1400,margin:"0 auto"}}>
      {/* Stats */}
      <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
        {[["Total",stats.total,"#0696D7"],["Tier 1",stats.tier1,"#00BFA5"],["Tier 2",stats.tier2,"#E8912D"],["AEC Firms",stats.aec,"#8B5CF6"],["Owners",stats.owners,"#E8912D"],["Gov't",stats.gov,"#64748B"],["Contractors",stats.con,"#1DB954"],["End-Users",stats.totalTrades,"#06B6D4"]].map(([l,v,c])=>(
          <div key={l} style={{padding:"12px 14px",background:"rgba(12,24,33,.6)",border:"1px solid rgba(148,163,184,.05)",borderRadius:3,flex:1,minWidth:100}}>
            <div style={{fontSize:8,color:"rgba(148,163,184,.35)",letterSpacing:2,textTransform:"uppercase",marginBottom:4,fontFamily:"'DM Mono',monospace"}}>{l}</div>
            <div style={{fontSize:20,fontWeight:700,color:c,fontFamily:"'Outfit',sans-serif"}}>{v}</div>
          </div>
        ))}
      </div>

      {/* Rep Breakdown */}
      <div style={{display:"flex",gap:8,marginBottom:16}}>
        {Object.entries(R).map(([name,{c}])=>(
          <div key={name} onClick={()=>setRep(rep===name?"All":name)} style={{flex:1,padding:"10px 12px",background:rep===name?`${c}12`:"rgba(12,24,33,.4)",border:`1px solid ${rep===name?`${c}30`:"rgba(148,163,184,.05)"}`,borderRadius:3,cursor:"pointer",borderLeft:`3px solid ${c}`,transition:"all .15s"}}>
            <div style={{fontSize:12,fontWeight:600,color:rep===name?c:"#E8ECEF"}}>{name}</div>
            <div style={{fontSize:9,color:"rgba(148,163,184,.4)",fontFamily:"'DM Mono',monospace",marginTop:2}}>{stats.byRep[name]} accounts · {ACCTS.filter(a=>a.rep===name&&a.tier==="Tier 1").length} Tier 1</div>
          </div>
        ))}
      </div>

      {/* Segment Filter */}
      <div style={{display:"flex",gap:4,marginBottom:14,flexWrap:"wrap"}}>
        {SEGS.map(s=>{
          const c=s==="All"?"#0696D7":(SEG_C[s]||"#94A3B8");
          const ct=s==="All"?ACCTS.length:(stats.bySeg[s]||0);
          return <button key={s} onClick={()=>setSeg(s)} style={{padding:"5px 10px",fontSize:10,fontWeight:500,
            background:seg===s?`${c}15`:"rgba(148,163,184,.03)",border:`1px solid ${seg===s?`${c}30`:"rgba(148,163,184,.06)"}`,
            color:seg===s?c:"#94A3B8",borderRadius:3,cursor:"pointer",fontFamily:"'DM Mono',monospace"
          }}>{s} ({ct})</button>;
        })}
      </div>

      {/* Column Header */}
      <div style={{display:"flex",alignItems:"center",gap:10,padding:"8px 16px 8px 19px",marginBottom:4}}>
        <span style={{flex:1,minWidth:200,fontSize:9,color:"rgba(148,163,184,.3)",letterSpacing:1.5,fontFamily:"'DM Mono',monospace"}}>ACCOUNT</span>
        <span style={{fontSize:9,color:"rgba(148,163,184,.3)",letterSpacing:1.5,fontFamily:"'DM Mono',monospace",width:40}}>TIER</span>
        <span style={{fontSize:9,color:"rgba(148,163,184,.3)",letterSpacing:1.5,fontFamily:"'DM Mono',monospace",width:80}}>SEGMENT</span>
        <span style={{fontSize:9,color:"rgba(148,163,184,.3)",letterSpacing:1.5,fontFamily:"'DM Mono',monospace",minWidth:100}}>REP</span>
        <span style={{fontSize:9,color:"rgba(148,163,184,.3)",letterSpacing:1.5,fontFamily:"'DM Mono',monospace",width:50,textAlign:"right"}}>TRADES</span>
        <span style={{fontSize:9,color:"rgba(148,163,184,.3)",letterSpacing:1.5,fontFamily:"'DM Mono',monospace",width:45,textAlign:"center"}}>GAP</span>
      </div>

      {/* Account List */}
      <div style={{maxHeight:"calc(100vh - 340px)",overflowY:"auto"}}>
        {filtered.map((a,i)=><Row key={a.id} a={a} idx={i}/>)}
      </div>

      {filtered.length===0&&<div style={{textAlign:"center",padding:40,color:"rgba(148,163,184,.25)",fontSize:12}}>No accounts match filters</div>}

      <div style={{padding:"6px 0",fontSize:10,color:"rgba(148,163,184,.25)",fontFamily:"'DM Mono',monospace",textAlign:"center",marginTop:8}}>
        Showing {filtered.length} of {ACCTS.length} accounts
      </div>

      <div style={{marginTop:20,padding:"14px 0",borderTop:"1px solid rgba(148,163,184,.04)",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:8}}>
        <div style={{fontSize:9,color:"rgba(148,163,184,.2)",fontFamily:"'DM Mono',monospace",letterSpacing:1}}>ACC INTELLIGENCE · Enriched via Vibe Prospecting + Explorium · {new Date().toLocaleDateString()}</div>
        <div style={{fontSize:9,color:"rgba(148,163,184,.15)",fontFamily:"'DM Mono',monospace"}}>Autodesk Construction Cloud · Build · Docs · BIM 360</div>
      </div>
    </div>
  </div>);
}
