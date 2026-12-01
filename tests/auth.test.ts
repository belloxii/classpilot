import {describe,expect,it} from "vitest";
import {hashPassword,verifyPassword} from "../src/lib/auth/password";
import {hasPermission} from "../src/lib/auth/permissions";
import {toSlug} from "../src/lib/slug";
describe("password hashing",()=>{
 it("verifies the correct password and rejects a wrong one",async()=>{
  const encoded=await hashPassword("correct horse battery staple");
  expect(encoded).not.toContain("correct horse");
  expect(await verifyPassword("correct horse battery staple",encoded)).toBe(true);
  expect(await verifyPassword("wrong password",encoded)).toBe(false);
 });
 it("rejects malformed hashes",async()=>{expect(await verifyPassword("anything","not-a-valid-hash")).toBe(false);});
});
describe("workspace permissions",()=>{
 it("allows instructors to create and edit events",()=>{expect(hasPermission("INSTRUCTOR","create_event")).toBe(true);expect(hasPermission("INSTRUCTOR","edit_event")).toBe(true);});
 it("limits assistants to workspace viewing",()=>{expect(hasPermission("ASSISTANT","create_event")).toBe(false);expect(hasPermission("ASSISTANT","delete_event")).toBe(false);expect(hasPermission("ASSISTANT","view_workspace")).toBe(true);});
});
describe("slug generation",()=>{
 it("normalizes unicode, punctuation and whitespace",()=>{expect(toSlug("  Bello's Learning Studio! ")).toBe("bello-s-learning-studio");expect(toSlug("École de Création")).toBe("ecole-de-creation");});
 it("returns an empty slug for invalid input",()=>{expect(toSlug("!!!")).toBe("");});
});