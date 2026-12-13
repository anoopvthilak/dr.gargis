'use client';
import { useEffect, useRef, useState } from 'react';
import { concerns, navigation } from '../content/home';

export function Header() {
 const [open,setOpen]=useState(false);
 const progress=useRef(null);
 useEffect(()=>{
  let frame=0;
  const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const distance=document.documentElement.scrollHeight-window.innerHeight; if(progress.current) progress.current.style.transform=`scaleX(${distance>0?window.scrollY/distance:0})`;});};
  const escape=(event)=>{if(event.key==='Escape') setOpen(false);};
  window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);window.addEventListener('keydown',escape);update();
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',update);window.removeEventListener('resize',update);window.removeEventListener('keydown',escape);};
 },[]);
 return <header className="header"><a className="wordmark" href="#home" onClick={()=>setOpen(false)}>DR. GARGI’S<span>APPEARANCE ALIGNMENT</span></a><nav id="main-navigation" className={open?'nav open':'nav'} aria-label="Main navigation">{navigation.map(([label,href])=><a key={label} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<a className="nav-cta" href="#contact" onClick={()=>setOpen(false)}>Book Consultation</a></nav><button className={open?'menu-toggle is-open':'menu-toggle'} onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="main-navigation" aria-label={open?'Close menu':'Open menu'}><span></span><span></span></button><span className="reading-progress" ref={progress} aria-hidden="true" /></header>
}
export function HeroMotion({children}) {
 const ref=useRef(null);
 useEffect(()=>{const el=ref.current; const media=window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'); let frame=0; function move(e){if(!media.matches)return; const r=el.getBoundingClientRect(); const x=((e.clientX-r.left)/r.width-.5)*20; const y=((e.clientY-r.top)/r.height-.5)*20; cancelAnimationFrame(frame); frame=requestAnimationFrame(()=>{el.style.setProperty('--mx',`${x}px`);el.style.setProperty('--my',`${y}px`)});} function reset(){cancelAnimationFrame(frame);el.style.setProperty('--mx','0px');el.style.setProperty('--my','0px');} el.addEventListener('pointermove',move);el.addEventListener('pointerleave',reset);media.addEventListener('change',reset);return()=>{cancelAnimationFrame(frame);el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',reset);media.removeEventListener('change',reset)}},[]);
 return <section id="home" className="hero" ref={ref}>{children}</section>
}
export function ConcernGrid(){
 const [selected,setSelected]=useState(null);
 return <><div className="concern-grid">{concerns.map(([name,category])=><button key={name} aria-pressed={selected?.[0]===name} onClick={()=>setSelected([name,category])}><span>{name}</span><span className="concern-icon" aria-hidden="true">+</span></button>)}</div><div className={`concern-result ${selected?'has-selection':''}`} aria-live="polite">{selected?<div className="concern-answer" key={selected[0]}><div><span className="result-label">YOUR SELECTED CONCERN</span><p>{selected[0]} <span>/ {selected[1]}</span></p></div><a href={`#${selected[1].toLowerCase()}`}>Explore {selected[1]} <span aria-hidden="true">↗</span></a></div>:<div className="concern-prompt"><span className="result-label">START HERE</span><p>Select a concern to explore its area of care.</p></div>}</div></>
}
export function RevealObserver(){useEffect(()=>{if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return; const items=document.querySelectorAll('[data-reveal]'); const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12}); items.forEach(item=>{item.classList.add('will-reveal');observer.observe(item)});return()=>observer.disconnect()},[]);return null}
