'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Brand } from './Brand';
import { solutions } from '@/config/solutions';

function HeaderContent({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const dropdown = useRef<HTMLDetailsElement>(null);
  const diagnostic = path.startsWith('/diagnostico');
  function close() { setOpen(false); if (dropdown.current) dropdown.current.open = false; }
  useEffect(() => {
    function key(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        if (dropdown.current) dropdown.current.open = false;
        if (open) button.current?.focus();
      }
    }
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) {
        setOpen(false);
        if (dropdown.current) dropdown.current.open = false;
      }
    }
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', outside);
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', outside); };
  }, [open]);
  return <header className="header" ref={header}><div className={`container header-inner ${diagnostic ? 'diagnostic-header' : ''}`}>
    <Brand />
    {diagnostic ? <Link className="quiet-link" href="/">Voltar ao site</Link> : <>
      <button ref={button} className="menu-button" aria-expanded={open} aria-controls="navigation" aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav id="navigation" className={open ? 'navigation is-open' : 'navigation'} aria-label="Principal">
        <Link href="/" onClick={close} aria-current={path === '/' ? 'page' : undefined}>Início</Link>
        <details ref={dropdown} className="dropdown"><summary>Soluções <ChevronDown size={16} /></summary><div><Link href="/solucoes" onClick={close}>Todas as soluções</Link>{solutions.map(s => <Link key={s.id} href={`/solucoes/${s.id}`} onClick={close}>{s.name}</Link>)}</div></details>
        {([['/como-funciona', 'Como funciona'], ['/planos', 'Planos'], ['/sobre', 'Sobre nós'], ['/contato', 'Contato']] as const).map(([href, label]) => <Link key={href} href={href} onClick={close} aria-current={path === href ? 'page' : undefined}>{label}</Link>)}
      </nav>
      <Link className="button header-cta" href="/diagnostico" onClick={close}>Diagnóstico gratuito</Link>
    </>}
  </div></header>;
}
export function Header() { const path = usePathname(); return <HeaderContent key={path} path={path} />; }
