import type {MetadataRoute} from 'next';
import {site} from '@/config/site';
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:'*',allow:process.env.PRODUCTION_READY==='true'?'/':undefined,disallow:process.env.PRODUCTION_READY==='true'?['/api/','/diagnostico/resultado/']:'/'},sitemap:`${site.url}/sitemap.xml`};}
