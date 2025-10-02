import { prisma } from "@/lib/prisma";


export default async function MembrePage() {
const sessions = await prisma.session.findMany({ orderBy: { date: "asc" } });
return (
<section className="space-y-4">
<h1 className="text-2xl font-semibold">Programme d'entraînements</h1>
<ul className="space-y-2">
{sessions.map(s => (
<li key={s.id} className="rounded-xl border p-3">
<div className="font-medium">{s.title}</div>
<div className="text-sm">{new Date(s.date).toLocaleString("fr-FR")}</div>
<div className="text-sm">{s.location} {s.team ? `• ${s.team}` : ""}</div>
{s.notes && <p className="text-sm">{s.notes}</p>}
</li>
))}
</ul>
</section>
);
}