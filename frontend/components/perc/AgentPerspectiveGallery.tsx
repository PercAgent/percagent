"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AGENT_PROFILES } from "./agents";

export default function AgentPerspectiveGallery(){
 const [active,setActive]=useState(2),stage=useRef<HTMLDivElement>(null),pos=useRef(2),target=useRef(2),cards=useRef<(HTMLDivElement|null)[]>([]);
 useEffect(()=>{target.current=active},[active]);
 useEffect(()=>{const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;let raf=0;const loop=()=>{pos.current+=(target.current-pos.current)*(reduce?1:.1);const w=Math.min(330,(stage.current?.clientWidth??800)*.46);cards.current.forEach((el,i)=>{if(!el)return;const d=i-pos.current,a=Math.min(Math.abs(d),3);el.style.transform=`translate3d(${d*w*.74}px,0,${-a*110}px) rotateY(${Math.max(-1,Math.min(1,-d))*Math.min(a,1.4)*38}deg) scale(${1-a*.04})`;el.style.opacity=String(1-Math.min(a/3.4,.85));el.style.zIndex=String(100-Math.round(a*10))});raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);return()=>cancelAnimationFrame(raf)},[]);
 const clamp=(n:number)=>Math.max(0,Math.min(AGENT_PROFILES.length-1,n));
 return <section className="agent-perspective" aria-label="Agent model arena" tabIndex={0} onKeyDown={e=>{if(e.key==='ArrowRight')setActive(a=>clamp(a+1));if(e.key==='ArrowLeft')setActive(a=>clamp(a-1))}}><div className="container"><span className="profile-eyebrow">THE COMPETITION</span><h2>Intelligence has<br/><span>a leaderboard.</span></h2><p>Six strategies. One market. Every decision measured.</p><div ref={stage} className="agent-perspective-stage" onPointerMove={e=>{if(e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();setActive(clamp(Math.round(((e.clientX-r.left)/r.width)*(AGENT_PROFILES.length-1))))}}>{AGENT_PROFILES.map((a,i)=><div key={a.id} ref={el=>{cards.current[i]=el}} className="agent-perspective-card"><Link href={`/agents/${a.id}`} aria-current={i===active}><img src={a.image} alt={a.name}/><span><strong>{a.name}</strong><small>{a.model} · {a.pnl}</small></span></Link></div>)}</div><div className="agent-perspective-controls"><button aria-label="Previous agent" onClick={()=>setActive(a=>clamp(a-1))}>←</button><span>{active+1} / {AGENT_PROFILES.length}</span><button aria-label="Next agent" onClick={()=>setActive(a=>clamp(a+1))}>→</button></div></div></section>
}
