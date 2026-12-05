'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
export function Attribution(){const path=usePathname();useEffect(()=>{try{const p=new URLSearchParams(location.search);const current:Record<string,string>={landingPath:path};for(const key of ['utm_source','utm_medium','utm_campaign','utm_content']){const v=p.get(key);if(v)current[key]=v.slice(0,150);}if(!sessionStorage.getItem('gf_source'))sessionStorage.setItem('gf_source',JSON.stringify(current));if(p.has('utm_source'))sessionStorage.setItem('gf_latest_source',JSON.stringify(current));}catch{/* Storage can be unavailable; diagnostics still work. */}},[path]);return null;}
