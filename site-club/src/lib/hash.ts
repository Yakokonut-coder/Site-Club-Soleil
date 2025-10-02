import bcrypt from "bcrypt";
export const hashPassword = async (pwd: string) => bcrypt.hash(pwd, 10);
export const verifyPassword = async (pwd: string, hash: string) =>
bcrypt.compare(pwd, hash);