"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";


export default function AuthForm() {
const [mode, setMode] = useState<"signin" | "signup">("signin");
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [loading, setLoading] = useState(false);
const [error, setError] = useState<string | null>(null);


const submit = async (e: React.FormEvent) => {
e.preventDefault();
setLoading(true); setError(null);
try {
if (mode === "signup") {
const res = await fetch("/api/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, password }) });
const data = await res.json();
if (!res.ok) throw new Error(data.error || "Signup failed");
await signIn("credentials", { email, password, callbackUrl: "/membre" });
} else {
const res = await signIn("credentials", { email, password, redirect: true, callbackUrl: "/membre" });
if ((res as any)?.error) throw new Error((res as any).error);
}
} catch (err: any) {
setError(err.message);
} finally {
setLoading(false);
}
};


return (
<form onSubmit={submit} className="mx-auto max-w-sm space-y-3 rounded-2xl border p-6 shadow">
<h2 className="text-xl font-semibold">{mode === "signin" ? "Connexion" : "Inscription"}</h2>
{mode === "signup" && (
<input className="w-full rounded border p-2" placeholder="Nom" value={name} onChange={e=>setName(e.target.value)} required />
)}
<input className="w-full rounded border p-2" type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
<input className="w-full rounded border p-2" type="password" placeholder="Mot de passe (min 6)" value={password} onChange={e=>setPassword(e.target.value)} required />
{error && <p className="text-sm text-red-600">{error}</p>}
<button disabled={loading} className="w-full rounded-xl border px-4 py-2 font-medium">
{loading ? "…" : mode === "signin" ? "Se connecter" : "S'inscrire"}
</button>
<p className="text-sm">
{mode === "signin" ? (
<>Pas de compte ? <button type="button" className="underline" onClick={()=>setMode("signup")}>Créer un compte</button></>
) : (
<>Déjà inscrit ? <button type="button" className="underline" onClick={()=>setMode("signin")}>Connexion</button></>
)}
</p>
</form>
);
}