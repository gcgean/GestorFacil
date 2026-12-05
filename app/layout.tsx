import type {Metadata} from 'next';
import {Header} from '@/components/Header';
import {Footer} from '@/components/Footer';
import {Attribution} from '@/components/Attribution';
import {site} from '@/config/site';
import {institutionalOnly, publicSite} from '@/config/publication';
import './globals.css';
export const metadata:Metadata={metadataBase:new URL(site.url),title:{default:'Gestor Fácil | Soluções Empresariais com IA em Fortaleza',template:'%s | Gestor Fácil'},description:site.description,openGraph:{title:'Gestor Fácil',description:site.description,locale:'pt_BR',type:'website',images:['/brand/logo-original.png']},robots:publicSite?{index:true,follow:true}:{index:false,follow:false},icons:{icon:'/brand/logo-original.png'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR" data-scroll-behavior="smooth"><body><a className="skip-link" href="#conteudo">Pular para o conteúdo</a>{!publicSite&&<div className="staging-banner">Ambiente de demonstração · Use dados fictícios. Atendimento comercial ainda não ativado.</div>}<Header/>{institutionalOnly ? null : <Attribution/>}<main id="conteudo">{children}</main><Footer/></body></html>;}
