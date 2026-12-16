import {z} from "zod";

export const growthObjectives=["GROW_WHATSAPP_COMMUNITY","SELL_PRODUCT_SERVICE","CREATE_AWARENESS","GENERATE_LEADS","HOST_TRAINING","BUILD_COMMUNITY"] as const;
export const growthObjectiveLabels={
 GROW_WHATSAPP_COMMUNITY:"Grow a WhatsApp community",
 SELL_PRODUCT_SERVICE:"Sell a product or service",
 CREATE_AWARENESS:"Create awareness",
 GENERATE_LEADS:"Generate qualified leads",
 HOST_TRAINING:"Host a training or masterclass",
 BUILD_COMMUNITY:"Build an engaged community"
} as const;
export const createGrowthProjectSchema=z.object({
 name:z.string().trim().min(3).max(120),
 description:z.string().trim().max(2000).optional().nullable(),
 primaryObjective:z.enum(growthObjectives),
 secondaryObjectives:z.array(z.enum(growthObjectives)).max(5).default([]),
 audience:z.string().trim().min(10).max(1000),
 offer:z.string().trim().max(1000).optional().nullable(),
 successMetric:z.string().trim().min(3).max(120),
 targetValue:z.number().int().positive().max(100000000).optional().nullable(),
 targetDate:z.iso.datetime().optional().nullable(),
 whatsappJoinUrl:z.url().max(2000).refine(value=>{try{const url=new URL(value);return url.protocol==="https:"&&["chat.whatsapp.com","wa.me"].includes(url.hostname);}catch{return false;}},{message:"Use a valid HTTPS WhatsApp invite link."}).optional().nullable(),
 conversionUrl:z.url().max(2000).refine(value=>{try{return new URL(value).protocol==="https:";}catch{return false;}},{message:"Use an HTTPS destination URL."}).optional().nullable()
}).refine(v=>!v.secondaryObjectives.includes(v.primaryObjective),{path:["secondaryObjectives"],message:"The primary objective cannot also be a secondary objective."});
export const updateGrowthProjectSchema=z.object({
 name:z.string().trim().min(3).max(120).optional(),
 description:z.string().trim().max(2000).nullable().optional(),
 audience:z.string().trim().min(10).max(1000).optional(),
 offer:z.string().trim().max(1000).nullable().optional(),
 successMetric:z.string().trim().min(3).max(120).optional(),
 targetValue:z.number().int().positive().max(100000000).nullable().optional(),
 targetDate:z.iso.datetime().nullable().optional(),
 status:z.enum(["DRAFT","ACTIVE","PAUSED","COMPLETED","ARCHIVED"]).optional(),
 whatsappJoinUrl:z.url().max(2000).refine(value=>{const url=new URL(value);return url.protocol==="https:"&&["chat.whatsapp.com","wa.me"].includes(url.hostname);},{message:"Use a valid HTTPS WhatsApp invite link."}).nullable().optional(),
 conversionUrl:z.url().max(2000).refine(value=>new URL(value).protocol==="https:",{message:"Use an HTTPS destination URL."}).nullable().optional(),
 publicPageEnabled:z.boolean().optional(),
 conversionHeadline:z.string().trim().max(180).nullable().optional(),
 conversionDescription:z.string().trim().max(1000).nullable().optional(),
 conversionCta:z.string().trim().max(80).nullable().optional()
}).refine(v=>Object.keys(v).length>0);
export const growthStrategySchema=z.object({
 executiveSummary:z.string().min(30).max(1500),
 positioning:z.string().min(20).max(1000),
 audienceInsight:z.string().min(20).max(1000),
 valueProposition:z.string().min(20).max(1000),
 primaryConversion:z.string().min(10).max(500),
 successMetrics:z.array(z.object({name:z.string().min(2).max(100),definition:z.string().min(5).max(300),target:z.string().min(1).max(100)})).min(2).max(6),
 channels:z.array(z.object({name:z.string().min(2).max(80),role:z.string().min(10).max(500),firstActions:z.array(z.string().min(5).max(250)).min(1).max(5)})).min(2).max(6),
 phases:z.array(z.object({name:z.string().min(2).max(80),timing:z.string().min(2).max(80),actions:z.array(z.string().min(5).max(250)).min(2).max(6),outcome:z.string().min(5).max(250)})).min(3).max(6),
 assets:z.array(z.string().min(5).max(250)).min(3).max(10),
 risks:z.array(z.object({risk:z.string().min(5).max(250),mitigation:z.string().min(5).max(300)})).min(2).max(6),
 assumptions:z.array(z.string().min(5).max(250)).min(1).max(6)
});
export type GrowthStrategy=z.infer<typeof growthStrategySchema>;
