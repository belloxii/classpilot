import { randomBytes, scrypt as nodeScrypt, timingSafeEqual } from "node:crypto";
const scrypt = (password: string, salt: Buffer) => new Promise<Buffer>((resolve,reject) => nodeScrypt(password,salt,64,(error,key)=>error?reject(error):resolve(key as Buffer)));
export async function hashPassword(password: string): Promise<string> {
 const salt=randomBytes(16); const key=await scrypt(password,salt); return `scrypt:${salt.toString("hex")}:${key.toString("hex")}`;
}
export async function verifyPassword(password: string, encoded: string): Promise<boolean> {
 const [algorithm,saltHex,keyHex]=encoded.split(":"); if(algorithm!=="scrypt"||!saltHex||!keyHex)return false;
 try { const expected=Buffer.from(keyHex,"hex"); const actual=await scrypt(password,Buffer.from(saltHex,"hex")); return expected.length===actual.length&&timingSafeEqual(expected,actual); } catch { return false; }
}