import {generatedContentSchema,type GeneratedContent} from "@/lib/validation/studio";
export function parseGeneratedContent(raw:string):GeneratedContent{
 let parsed:unknown;
 try{parsed=JSON.parse(raw);}catch{throw new Error("The AI provider returned invalid JSON. Please regenerate.");}
 const result=generatedContentSchema.safeParse(parsed);
 if(!result.success)throw new Error("The AI response did not match the required learning-content structure. Please regenerate.");
 return result.data;
}
