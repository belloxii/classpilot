import {afterEach,describe,expect,it,vi} from "vitest";
import {decryptSecret,encryptSecret} from "../src/lib/social/crypto";
import {authorizationUrl,createPkce,publishTextPost} from "../src/lib/social/providers";

afterEach(()=>{vi.unstubAllEnvs();vi.unstubAllGlobals();vi.restoreAllMocks();});

describe("social publishing security and provider adapters",()=>{
 it("encrypts tokens with authenticated encryption and decrypts them",()=>{
  vi.stubEnv("SOCIAL_TOKEN_ENCRYPTION_KEY",Buffer.alloc(32,7).toString("base64"));
  const encrypted=encryptSecret("sensitive-access-token");
  expect(encrypted).not.toContain("sensitive-access-token");
  expect(decryptSecret(encrypted)).toBe("sensitive-access-token");
  expect(()=>decryptSecret(encrypted.slice(0,-2)+"aa")).toThrow();
 });
 it("creates X OAuth URLs with PKCE and least-privilege publishing scopes",()=>{
  vi.stubEnv("X_CLIENT_ID","test-client");
  const pkce=createPkce(),url=new URL(authorizationUrl("X","random-state",pkce.verifier));
  expect(url.hostname).toBe("x.com");
  expect(url.searchParams.get("state")).toBe("random-state");
  expect(url.searchParams.get("code_challenge_method")).toBe("S256");
  expect(url.searchParams.get("code_challenge")).toBe(pkce.challenge);
  expect(url.searchParams.get("scope")).toContain("tweet.write");
  expect(url.searchParams.get("scope")).toContain("offline.access");
 });
 it("publishes X text using the official v2 create-post endpoint",async()=>{
  const fetchMock=vi.fn().mockResolvedValue(new Response(JSON.stringify({data:{id:"post-123",text:"Hello"}}),{status:201,headers:{"Content-Type":"application/json"}}));
  vi.stubGlobal("fetch",fetchMock);
  const result=await publishTextPost("X","access-token","account-1","Hello");
  expect(result.id).toBe("post-123");
  expect(fetchMock.mock.calls[0][0]).toBe("https://api.x.com/2/tweets");
  const init=fetchMock.mock.calls[0][1] as RequestInit;
  expect(JSON.parse(String(init.body))).toEqual({text:"Hello"});
 });
 it("publishes LinkedIn member text through the Posts API",async()=>{
  const fetchMock=vi.fn().mockResolvedValue(new Response("",{status:201,headers:{"x-restli-id":"urn:li:share:456"}}));
  vi.stubGlobal("fetch",fetchMock);
  const result=await publishTextPost("LINKEDIN","access-token","member-1","A professional update");
  expect(result.id).toBe("urn:li:share:456");
  expect(fetchMock.mock.calls[0][0]).toBe("https://api.linkedin.com/rest/posts");
  const init=fetchMock.mock.calls[0][1] as RequestInit;
  const body=JSON.parse(String(init.body));
  expect(body.author).toBe("urn:li:person:member-1");
  expect(body.commentary).toBe("A professional update");
  expect(body.lifecycleState).toBe("PUBLISHED");
 });
 it("surfaces provider HTTP errors for the scheduler to handle",async()=>{
  const fetchMock=vi.fn().mockResolvedValue(new Response(JSON.stringify({detail:"Rate limit exceeded"}),{status:429}));
  vi.stubGlobal("fetch",fetchMock);
  await expect(publishTextPost("X","token","account","Hello")).rejects.toMatchObject({message:"Rate limit exceeded",status:429});
 });
});
