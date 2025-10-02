import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/hash";
import { z } from "zod";


const schema = z.object({ name: z.string().min(2), email: z.string().email(), password: z.string().min(6) });


export async function POST(req: Request) {
const body = await req.json();
const parsed = schema.safeParse(body);
if (!parsed.success) return NextResponse.json({ error: "Invalid data" }, { status: 400 });
const { name, email, password } = parsed.data;
const exists = await prisma.user.findUnique({ where: { email } });
if (exists) return NextResponse.json({ error: "Email already used" }, { status: 409 });
const passwordHash = await hashPassword(password);
await prisma.user.create({ data: { name, email, passwordHash } });
return NextResponse.json({ ok: true });
}