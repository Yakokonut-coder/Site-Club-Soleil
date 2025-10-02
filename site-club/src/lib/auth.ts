import NextAuth, { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/hash";
import { z } from "zod";


const credsSchema = z.object({ email: z.string().email(), password: z.string().min(6) });


export const authOptions: NextAuthOptions = {
session: { strategy: "jwt" },
pages: { signIn: "/auth/signin" },
providers: [
Credentials({
name: "Credentials",
credentials: { email: { label: "Email", type: "email" }, password: { label: "Password", type: "password" } },
async authorize(credentials) {
const parsed = credsSchema.safeParse(credentials);
if (!parsed.success) return null;
const { email, password } = parsed.data;
const user = await prisma.user.findUnique({ where: { email } });
if (!user) return null;
const ok = await verifyPassword(password, user.passwordHash);
if (!ok) return null;
return { id: user.id, email: user.email, name: user.name, role: user.role } as any;
},
}),
],
callbacks: {
async jwt({ token, user }) {
if (user) token.role = (user as any).role;
return token;
},
async session({ session, token }) {
(session as any).role = token.role;
return session;
},
},
};