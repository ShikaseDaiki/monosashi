import NextAuth, { type NextAuthOptions } from "next-auth";
import { nextAuthOptions } from "./options";


const handler = NextAuth(nextAuthOptions as NextAuthOptions)

export { handler as GET, handler as POST }