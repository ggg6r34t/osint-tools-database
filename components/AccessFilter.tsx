type AccessFilterValue = "All" | "Free" | "Freemium" | "Paid";

type AccessCounts = {
  Free: number;
  Freemium: number;
  Paid: number;
};

type AccessFilterProps = {
  value: AccessFilterValue;
  onChange: (value: AccessFilterValue) => void;
  counts: AccessCounts;
};

export const AccessFilter = ({ value, onChange, counts }: AccessFilterProps) => {
  const opts: AccessFilterValue[] = ["All","Free","Freemium","Paid"];
  return (
    <div style={{display:"flex",gap:3,background:"rgba(255,255,255,0.03)",borderRadius:8,padding:3,border:"1px solid rgba(255,255,255,0.06)"}} role="radiogroup" aria-label="Filter by access tier">
      {opts.map(o=>{
        const act=value===o;const cnt=o==="All"?null:counts[o]||0;
        return <button key={o} role="radio" aria-checked={act} onClick={()=>onChange(o)}
          style={{background:act?"rgba(255,255,255,0.08)":"transparent",border:"none",borderRadius:6,padding:"0.35rem 0.6rem",color:act?"#e0e0ff":"#666688",fontSize:"0.71rem",cursor:"pointer",fontWeight:act?600:400,transition:"all 0.15s ease",outline:"none"}}
          onFocus={e=>{e.currentTarget.style.boxShadow="0 0 0 2px rgba(129,140,248,0.4)"}} onBlur={e=>{e.currentTarget.style.boxShadow="none"}}
        >{o}{cnt!==null?` (${cnt})`:""}</button>
      })}
    </div>
  );
};
