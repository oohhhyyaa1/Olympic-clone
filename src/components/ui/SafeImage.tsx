"use client";
import {useState,type ImgHTMLAttributes} from "react";
type Props=ImgHTMLAttributes<HTMLImageElement>&{fallbackSrc?:string};
const fallback="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'%3E%3Cdefs%3E%3ClinearGradient id='g' x2='1' y2='1'%3E%3Cstop stop-color='%230b1728'/%3E%3Cstop offset='1' stop-color='%23006db5'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='600' fill='url(%23g)'/%3E%3Ccircle cx='400' cy='300' r='115' fill='none' stroke='%23ffffff' stroke-opacity='.25' stroke-width='12'/%3E%3Ctext x='400' y='470' fill='white' fill-opacity='.8' font-family='Arial' font-size='26' text-anchor='middle'%3EOlympic Stories%3C/text%3E%3C/svg%3E";
export function SafeImage({src,alt,fallbackSrc,className,style,...props}:Props){
  const [failed,setFailed]=useState(false);
  return <img {...props} src={failed?(fallbackSrc||fallback):src} alt={alt||""} className={className} style={{width:"100%",maxWidth:"100%",...style}} onError={()=>setFailed(true)}/>;
}
