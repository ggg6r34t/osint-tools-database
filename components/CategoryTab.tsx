import { categories } from "@/data/categories";

type Category = (typeof categories)[number];

type CategoryTabProps = {
  cat: Category;
  isActive: boolean;
  onClick: () => void;
};

export const CategoryTab = ({ cat, isActive, onClick }: CategoryTabProps) => (
  <button onClick={onClick} role="tab" aria-selected={isActive} tabIndex={isActive?0:-1}
    style={{ background:isActive?cat.color+"18":"transparent", border:`1px solid ${isActive?cat.color+"40":"rgba(255,255,255,0.06)"}`, borderRadius:8, padding:"0.45rem 0.75rem", color:isActive?cat.color:"#7777aa", fontSize:"0.74rem", cursor:"pointer", fontWeight:isActive?600:400, transition:"all 0.2s ease", whiteSpace:"nowrap", outline:"none", lineHeight:1.3, position:"relative" }}
    onMouseEnter={e=>{if(!isActive){e.currentTarget.style.background="rgba(255,255,255,0.04)";e.currentTarget.style.color="#aaaacc"}}}
    onMouseLeave={e=>{if(!isActive){e.currentTarget.style.background="transparent";e.currentTarget.style.color="#7777aa"}}}
    onFocus={e=>{e.currentTarget.style.boxShadow=`0 0 0 2px ${cat.color}55`}} onBlur={e=>{e.currentTarget.style.boxShadow="none"}}
  >
    <span style={{marginRight:5}}>{cat.icon}</span>{cat.title}
    <span style={{marginLeft:6,fontSize:"0.63rem",opacity:0.6}}>({cat.tools.length})</span>
    {cat.isNew && <span style={{position:"absolute",top:-4,right:-4,background:"linear-gradient(135deg,#f59e0b,#ef4444)",color:"#fff",fontSize:"0.5rem",fontWeight:700,padding:"1px 5px",borderRadius:6,letterSpacing:"0.05em"}}>NEW</span>}
  </button>
);
