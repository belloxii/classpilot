export type AIProviderResult={content:string;provider:string;model:string};
export class AIProviderError extends Error{constructor(message:string,public status=502){super(message);this.name="AIProviderError";}}
export async function generateWithAI(prompt:string):Promise<AIProviderResult>{
 const apiKey=process.env.AI_API_KEY;if(!apiKey)throw new AIProviderError("AI generation is not configured. Add AI_API_KEY in the server environment.",503);
 const provider=(process.env.AI_PROVIDER||"openai").toLowerCase();const model=process.env.AI_MODEL||"gpt-4o-mini";
 const base=(process.env.AI_BASE_URL||"https://api.openai.com/v1").replace(/\/$/,"");const endpoint=base.endsWith("/chat/completions")?base:base+"/chat/completions";
 let response:Response;
 try{response=await fetch(endpoint,{method:"POST",headers:{"Authorization":"Bearer "+apiKey,"Content-Type":"application/json"},body:JSON.stringify({model,messages:[{role:"system",content:"Return strictly valid JSON only. No markdown fences or prose outside the JSON."},{role:"user",content:prompt}],response_format:{type:"json_object"},temperature:0.35}),signal:AbortSignal.timeout(60000),cache:"no-store"});}
 catch(error){if(error instanceof Error&&error.name==="TimeoutError")throw new AIProviderError("The AI provider timed out. Please try again.",504);throw new AIProviderError("Could not connect to the configured AI provider. Please try again.",502);}
 if(!response.ok){const status=response.status;if(status===429)throw new AIProviderError("The AI provider is rate-limiting requests. Please wait and retry.",429);if(status===401||status===403)throw new AIProviderError("The AI provider rejected the configured credentials. Check AI_API_KEY.",503);throw new AIProviderError("The AI provider could not complete this generation (HTTP "+status+").",502);}
 const payload=await response.json() as {choices?:Array<{message?:{content?:string|null}}>};const content=payload.choices?.[0]?.message?.content;
 if(typeof content!=="string"||!content.trim())throw new AIProviderError("The AI provider returned an empty response.",502);
 return {content,provider,model};
}