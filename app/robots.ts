import type {MetadataRoute} from 'next';
import {site} from '@/config/site';
import {publicSite} from '@/config/publication';
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:'*',allow:publicSite?'/':undefined,disallow:publicSite?['/api/','/diagnostico/resultado/']:'/'},sitemap:`${site.url}/sitemap.xml`};}
