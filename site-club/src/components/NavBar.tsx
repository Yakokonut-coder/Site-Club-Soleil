"use client";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";


export default function NavBar() {
const { data: session } = useSession();
return (
<header className="flex items-center justify-between p-4 border-b">
<Link href="/" className="text-lg font-bold">Basket Club</Link>
<nav className="flex items-center gap-4">
<Link href="/club">Le club</Link>
<Link href="/equipes">Équipes</Link>
<Link href="/contact">Contact</Link>
{session ? (
<>
<Link href="/membre">Espace membre</Link>
<button onClick={()=>signOut({ callbackUrl: "/" })} className="rounded-xl border px-3 py-1">Déconnexion</button>
</>
) : (
<Link href="/auth/signin" className="rounded-xl border px-3 py-1">Connexion</Link>
)}
</nav>
</header>
);
}