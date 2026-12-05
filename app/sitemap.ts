import type {MetadataRoute} from 'next';
import {site} from '@/config/site';
import {solutions} from '@/config/solutions';
export default function sitemap():MetadataRoute.Sitemap{return ['','/solucoes','/como-funciona','/planos','/sobre','/contato','/diagnostico','/diagnostico/presenca-digital','/politica-de-privacidade','/termos-de-uso',...solutions.map(s=>`/solucoes/${s.id}`)].map(p=>({url:`${site.url}${p}`}));}
