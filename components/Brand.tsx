import Image from 'next/image';
import Link from 'next/link';
export function Brand(){return <Link href="/" className="brand" aria-label="Gestor Fácil — início"><span className="brand-symbol"><Image src="/brand/logo-original.png" alt="" width={62} height={67} priority/></span><span><strong>GESTOR FÁCIL</strong><small>Soluções Empresariais com IA</small></span></Link>;}
