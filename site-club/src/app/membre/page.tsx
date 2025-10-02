import { prisma } from "@/lib/prisma";

export default async function MembrePage() {
  try {
    const sessions = await prisma.session.findMany({ orderBy: { date: "asc" } });

    if (!sessions.length) {
      return (
        <section className="space-y-4">
          <h1 className="text-2xl font-semibold">Programme d'entraînements</h1>
          <p>Aucune séance trouvée. Ajoute-en une via Prisma Studio :</p>
          <pre className="rounded-xl border p-3">npx prisma studio → Session → Add Record</pre>
        </section>
      );
    }

    return (
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold">Programme d'entraînements</h1>
        <ul className="space-y-2">
          {sessions.map((s) => (
            <li key={s.id} className="rounded-xl border p-3">
              <div className="font-medium">{s.title}</div>
              <div className="text-sm">{new Date(s.date).toLocaleString("fr-FR")}</div>
              <div className="text-sm">
                {s.location} {s.team ? `• ${s.team}` : ""}
              </div>
              {s.notes && <p className="text-sm">{s.notes}</p>}
            </li>
          ))}
        </ul>
      </section>
    );
  } catch (e: any) {
    return (
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold">Programme d'entraînements</h1>
        <p className="text-red-600">Erreur DB :</p>
        <pre className="whitespace-pre-wrap rounded-xl border p-3">
          {e?.message ?? String(e)}
        </pre>
        <p>Vérifie que la migration a bien été lancée : <code>npx prisma migrate dev --name init</code></p>
      </section>
    );
  }
}