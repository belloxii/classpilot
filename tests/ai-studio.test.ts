import {describe,expect,it,vi,afterEach} from "vitest";
import {buildGenerationPrompt} from "../src/lib/ai/prompts";
import {parseGeneratedContent} from "../src/lib/ai/parse";
import {generateContentSchema,generatedContentSchema} from "../src/lib/validation/studio";
const input={topic:"AI website creation",audience:"Beginners and small business owners",level:"BEGINNER" as const,durationHours:4,objectives:["Create a working website","Publish a responsive landing page"],contentType:"CURRICULUM" as const};
const validContent={title:"AI Website Creation Masterclass",summary:"A practical four-hour introduction to planning, building and publishing a responsive website with AI tools.",audience:"Beginners and small business owners",learningOutcomes:["Plan a website structure for a real business","Build and publish a responsive website"],modules:[{title:"Plan the website",durationMinutes:60,objectives:["Define the website goal and target visitor"],lessons:[{title:"Website planning",summary:"Turn a business need into a clear website brief and page structure.",activities:["Write a one-page website brief"],teachingNotes:["Ask learners to identify one measurable visitor action"]}]}],assessment:{quizzes:["Identify the purpose of a call to action"],assignments:["Create and publish a five-section business landing page"],capstone:"Publish a responsive website and present the design decisions."}};
describe("AI Studio validation",()=>{
 it("accepts a valid generation request",()=>{expect(generateContentSchema.safeParse(input).success).toBe(true);});
 it("rejects an invalid topic and missing objectives",()=>{expect(generateContentSchema.safeParse({...input,topic:"bad",objectives:[]}).success).toBe(false);});
 it("accepts the structured instructional design response",()=>{expect(generatedContentSchema.safeParse(validContent).success).toBe(true);});
 it("rejects a response missing lesson activities",()=>{const invalid=structuredClone(validContent);invalid.modules[0].lessons[0].activities=[];expect(generatedContentSchema.safeParse(invalid).success).toBe(false);});
});
describe("AI prompt construction",()=>{
 it("includes audience, duration, objectives and output contract",()=>{const prompt=buildGenerationPrompt(input);expect(prompt).toContain(input.audience);expect(prompt).toContain("4 hours");expect(prompt).toContain("Create a working website");expect(prompt).toContain("valid JSON object");});
 it("changes guidance for slide outline requests",()=>{const prompt=buildGenerationPrompt({...input,contentType:"SLIDE_OUTLINE"});expect(prompt).toContain("presentation-ready slide outline");});
});
describe("AI response parsing",()=>{
 it("parses a valid JSON response",()=>{expect(parseGeneratedContent(JSON.stringify(validContent)).title).toBe(validContent.title);});
 it("rejects malformed JSON and invalid structures",()=>{expect(()=>parseGeneratedContent("not json")).toThrow("invalid JSON");expect(()=>parseGeneratedContent(JSON.stringify({title:"Only a title"}))).toThrow("required learning-content structure");});
});
describe("AI provider",()=>{
 afterEach(()=>{vi.unstubAllEnvs();vi.unstubAllGlobals();});
 it("returns a clear configuration error when no key is present",async()=>{
  vi.stubEnv("AI_API_KEY","");const {generateWithAI}=await import("../src/lib/ai/provider");await expect(generateWithAI("prompt")).rejects.toMatchObject({status:503});
 });
});
