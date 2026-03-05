import { getAccessStyle } from "@/lib/style";
import { categories } from "@/data/categories";

type Tool = (typeof categories)[number]["tools"][number];

type ToolCardProps = {
  tool: Tool;
  catColor?: string;
  catTitle?: string;
  showCategory: boolean;
};

export const ToolCard = ({ tool, catColor, catTitle, showCategory }: ToolCardProps) => {
  const acs = getAccessStyle(tool.access);
  return (
    <a href={tool.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${tool.name}`}
      style={{ display:"block", textDecoration:"none", color:"inherit", background:"rgba(255,255,255,0.025)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:12, padding:"0.85rem 1rem", transition:"all 0.2s ease", cursor:"pointer", position:"relative", overflow:"hidden" }}
      onMouseEnter={e=>{e.currentTarget.style.background="rgba(255,255,255,0.055)";e.currentTarget.style.borderColor=(catColor||"#818cf8")+"44";e.currentTarget.style.transform="translateY(-1px)";e.currentTarget.style.boxShadow=`0 4px 20px ${(catColor||"#818cf8")}15`}}
      onMouseLeave={e=>{e.currentTarget.style.background="rgba(255,255,255,0.025)";e.currentTarget.style.borderColor="rgba(255,255,255,0.06)";e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none"}}
      onFocus={e=>{e.currentTarget.style.outline=`2px solid ${catColor||"#818cf8"}`;e.currentTarget.style.outlineOffset="2px"}}
      onBlur={e=>{e.currentTarget.style.outline="none"}}
    >
      <div style={{position:"absolute",left:0,top:"50%",transform:"translateY(-50%)",width:3,height:"40%",background:catColor||"#818cf8",borderRadius:"0 3px 3px 0",opacity:0.6}}/>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"0.75rem"}}>
        <div style={{flex:1,minWidth:0}}>
          <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:4}}>
            <span style={{fontWeight:600,fontSize:"0.88rem",color:"#ebebff",letterSpacing:"-0.01em"}}>{tool.name}</span>
            {showCategory && catTitle && (
              <span style={{fontSize:"0.6rem",fontWeight:500,background:(catColor||"#818cf8")+"18",color:catColor||"#818cf8",padding:"2px 7px",borderRadius:6,border:`1px solid ${(catColor||"#818cf8")}25`,whiteSpace:"nowrap",letterSpacing:"0.02em",textTransform:"uppercase"}}>{catTitle}</span>
            )}
          </div>
          <p style={{color:"#8888aa",fontSize:"0.77rem",margin:0,lineHeight:1.45}}>{tool.desc}</p>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8,flexShrink:0,marginTop:2}}>
          <span style={{fontSize:"0.64rem",fontWeight:500,color:acs.text,background:acs.bg,border:`1px solid ${acs.border}`,padding:"3px 8px",borderRadius:6,whiteSpace:"nowrap"}}>{tool.access}</span>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{opacity:0.35,flexShrink:0}}><path d="M6 3L11 8L6 13" stroke="#aaa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
      </div>
    </a>
  );
};
