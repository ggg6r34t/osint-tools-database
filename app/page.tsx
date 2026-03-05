
/* ───────────────────────────── APP ───────────────────────────── */
"use client"

import { AccessFilter } from "@/components/AccessFilter";
import { CategoryTab } from "@/components/CategoryTab";
import { ToolCard } from "@/components/ToolCard";
import { categories } from "@/data/categories";
import { TOTAL_TOOLS } from "@/lib/style";
import { useState, useMemo, useCallback, useRef, useEffect } from "react";

type AccessFilterValue = "All" | "Free" | "Freemium" | "Paid";

export default function Home() {
  const [active, setActive] = useState("identity");
  const [search, setSearch] = useState("");
  const [accessFilter, setAccessFilter] = useState<AccessFilterValue>("All");
  const searchRef = useRef<HTMLInputElement>(null);
  const cat = categories.find(c=>c.id===active);

  useEffect(()=>{
    const h=(e: KeyboardEvent)=>{if((e.metaKey||e.ctrlKey)&&e.key==="k"){e.preventDefault();searchRef.current?.focus()}};
    window.addEventListener("keydown",h);return()=>window.removeEventListener("keydown",h);
  },[]);

  const matchesAccess = useCallback((a: string, f: AccessFilterValue)=>{
    if(f==="All")return true;
    if(f==="Free")return a==="Free"||a==="Free / CLI"||a==="Free (registration)";
    if(f==="Paid")return a.startsWith("Paid")||a.includes("Enterprise")||a.startsWith("Varies");
    if(f==="Freemium")return a==="Freemium";
    return true;
  },[]);

  const searchResults = useMemo(()=>{
    const q=search.trim().toLowerCase();if(!q)return null;
    return categories.flatMap(c=>c.tools.filter(t=>(t.name.toLowerCase().includes(q)||t.desc.toLowerCase().includes(q))&&matchesAccess(t.access,accessFilter)).map(t=>({...t,category:c.title,catColor:c.color})));
  },[search,accessFilter,matchesAccess]);

  const filteredCategoryTools = useMemo(()=>{
    if(!cat)return[];if(accessFilter==="All")return cat.tools;
    return cat.tools.filter(t=>matchesAccess(t.access,accessFilter));
  },[cat,accessFilter,matchesAccess]);

  const accessCounts = useMemo(()=>{
    const q=search.trim().toLowerCase();
    const pool=q?categories.flatMap(c=>c.tools.filter(t=>t.name.toLowerCase().includes(q)||t.desc.toLowerCase().includes(q))):cat?cat.tools:[];
    return {
      Free:pool.filter(t=>t.access==="Free"||t.access==="Free / CLI"||t.access==="Free (registration)").length,
      Freemium:pool.filter(t=>t.access==="Freemium").length,
      Paid:pool.filter(t=>t.access.startsWith("Paid")||t.access.includes("Enterprise")||t.access.startsWith("Varies")).length
    };
  },[search,cat]);

  const isSearching=search.trim().length>0;
  const displayedCount=isSearching?(searchResults?.length||0):filteredCategoryTools.length;

  return (
    <div style={{minHeight:"100vh",background:"#08081a",color:"#e0e0ee",fontFamily:"'Segoe UI',-apple-system,system-ui,sans-serif"}}>
      <div style={{maxWidth:1000,margin:"0 auto",padding:"2rem 1.25rem 3rem"}}>

        <header style={{textAlign:"center",marginBottom:"1.75rem"}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:10,marginBottom:6}}>
            <div style={{width:36,height:36,borderRadius:10,background:"linear-gradient(135deg,#818cf8,#6366f1)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.1rem"}}>🔍</div>
            <h1 style={{fontSize:"1.55rem",fontWeight:700,margin:0,color:"#ececff",letterSpacing:"-0.03em"}}>OSINT Tools Database</h1>
          </div>
          <p style={{color:"#666688",fontSize:"0.82rem",margin:"4px 0 0 0"}}>{TOTAL_TOOLS} tools across {categories.length} categories — publicly accessible sources for VIP investigation</p>
        </header>

        <div style={{display:"flex",gap:"0.6rem",marginBottom:"1rem",flexWrap:"wrap",alignItems:"center"}}>
          <div style={{flex:1,minWidth:220,position:"relative"}}>
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",opacity:0.35}}><circle cx="7" cy="7" r="5.5" stroke="#aaa" strokeWidth="1.5"/><path d="M11 11L14 14" stroke="#aaa" strokeWidth="1.5" strokeLinecap="round"/></svg>
            <input ref={searchRef} type="text" placeholder="Search all tools...  (Ctrl+K)" value={search} onChange={e=>setSearch(e.target.value)} aria-label="Search tools"
              style={{width:"100%",padding:"0.65rem 0.9rem 0.65rem 2.3rem",background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:10,color:"#e0e0ee",fontSize:"0.85rem",outline:"none",boxSizing:"border-box",transition:"border-color 0.2s,box-shadow 0.2s"}}
              onFocus={e=>{e.target.style.borderColor="rgba(129,140,248,0.5)";e.target.style.boxShadow="0 0 0 3px rgba(129,140,248,0.12)"}}
              onBlur={e=>{e.target.style.borderColor="rgba(255,255,255,0.08)";e.target.style.boxShadow="none"}}
            />
            {search&&<button onClick={()=>setSearch("")} aria-label="Clear search" style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",background:"rgba(255,255,255,0.08)",border:"none",borderRadius:6,width:22,height:22,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:"#999",fontSize:"0.75rem",padding:0,lineHeight:1}}>✕</button>}
          </div>
          <AccessFilter value={accessFilter} onChange={setAccessFilter} counts={accessCounts}/>
        </div>

        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.75rem",minHeight:24}}>
          <p style={{color:"#666688",fontSize:"0.76rem",margin:0}}>
            {isSearching?`${displayedCount} result${displayedCount!==1?"s":""} for "${search.trim()}"${accessFilter!=="All"?` · ${accessFilter}`:""}`:`${displayedCount} tool${displayedCount!==1?"s":""}${accessFilter!=="All"?` · ${accessFilter}`:""}`}
          </p>
          {isSearching&&displayedCount>0&&<button onClick={()=>{setSearch("");setAccessFilter("All")}} style={{background:"none",border:"none",color:"#818cf8",fontSize:"0.74rem",cursor:"pointer",padding:0}}>Clear search</button>}
        </div>

        {!isSearching&&(
          <div role="tablist" aria-label="Tool categories" style={{display:"flex",flexWrap:"wrap",gap:"0.4rem",marginBottom:"1.25rem"}}>
            {categories.map(c=><CategoryTab key={c.id} cat={c} isActive={active===c.id} onClick={()=>setActive(c.id)}/>)}
          </div>
        )}

        {isSearching?(
          searchResults&&searchResults.length>0?(
            <div style={{display:"flex",flexDirection:"column",gap:"0.45rem"}} role="list">{searchResults.map((t,i)=><div key={`${t.name}-${i}`} role="listitem"><ToolCard tool={t} catColor={t.catColor} catTitle={t.category} showCategory/></div>)}</div>
          ):(
            <div style={{textAlign:"center",padding:"3rem 1rem"}}>
              <div style={{fontSize:"2.5rem",marginBottom:"0.75rem",opacity:0.4}}>🔎</div>
              <p style={{color:"#666688",fontSize:"0.9rem",margin:"0 0 0.4rem 0"}}>No tools found for &quot;<strong style={{color:"#9999bb"}}>{search.trim()}</strong>&quot;{accessFilter!=="All"&&<span> in <strong style={{color:"#9999bb"}}>{accessFilter}</strong> tier</span>}</p>
              <p style={{color:"#555577",fontSize:"0.78rem",margin:0}}>Try a broader search term or adjust the access filter</p>
            </div>
          )
        ):(
          cat&&(
            <div role="tabpanel" id={`panel-${cat.id}`} aria-label={cat.title}>
              <div style={{marginBottom:"1rem",display:"flex",alignItems:"center",gap:10}}>
                <div>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <h2 style={{fontSize:"1.1rem",color:cat.color,margin:0,fontWeight:600,letterSpacing:"-0.01em"}}>{cat.icon}  {cat.title}</h2>
                    {cat.isNew&&<span style={{background:"linear-gradient(135deg,#f59e0b,#ef4444)",color:"#fff",fontSize:"0.6rem",fontWeight:700,padding:"2px 8px",borderRadius:6}}>NEW CATEGORY</span>}
                  </div>
                  <p style={{color:"#666688",fontSize:"0.8rem",margin:"4px 0 0 0"}}>{cat.description}</p>
                </div>
              </div>
              {filteredCategoryTools.length>0?(
                <div style={{display:"flex",flexDirection:"column",gap:"0.45rem"}} role="list">{filteredCategoryTools.map((t,i)=><div key={`${t.name}-${i}`} role="listitem"><ToolCard tool={t} catColor={cat.color} showCategory={false}/></div>)}</div>
              ):(
                <div style={{textAlign:"center",padding:"2.5rem 1rem"}}><p style={{color:"#666688",fontSize:"0.85rem",margin:0}}>No <strong style={{color:"#9999bb"}}>{accessFilter}</strong> tools in this category</p></div>
              )}
            </div>
          )
        )}

        <div style={{marginTop:"2rem",background:"rgba(200,50,50,0.06)",border:"1px solid rgba(200,50,50,0.12)",borderRadius:12,padding:"1rem 1.15rem"}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
            <div style={{width:6,height:6,borderRadius:"50%",background:"#f87171",boxShadow:"0 0 6px rgba(248,113,113,0.5)"}}/>
            <span style={{color:"#f87171",fontSize:"0.72rem",fontWeight:700,letterSpacing:"0.08em",textTransform:"uppercase"}}>Operational Note</span>
          </div>
          <p style={{color:"#bb7777",fontSize:"0.76rem",margin:0,lineHeight:1.6}}>
            All sources listed are publicly accessible and legal to query. For the subject <strong style={{color:"#ddaaaa"}}>Jane Doe</strong>, prioritize: <strong>Hunter.io / Phonebook.cz</strong> (IOM email discovery), <strong>Have I Been Pwned / DeHashed</strong> (breach checks), <strong>FEC.gov / OpenSecrets</strong> (US political donations from prior government roles), <strong>Companies House UK</strong> (Schillings partnership records), <strong>IOM.int</strong> (public travel schedule and events), <strong>Yandex + PimEyes</strong> (facial image proliferation), <strong>Maltego</strong> (map her relationship network), <strong>Google Alerts + Visualping</strong> (continuous monitoring), and <strong>Wayback Machine</strong> (archived profiles from White House tenure).
          </p>
        </div>
      </div>
    </div>
  );
}
