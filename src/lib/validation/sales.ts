import { z } from "zod";
export const priceTierSchema=z.object({
 name:z.string().trim().min(2).max(80),
 description:z.string().trim().max(1000).optional().nullable(),
 amountKobo:z.number().int().min(0).max(1000000000),
 capacity:z.number().int().positive().max(1000000).optional().nullable(),
 isActive:z.boolean().default(true)
});
export const couponSchema=z.object({
 code:z.string().trim().min(3).max(32).regex(/^[A-Za-z0-9_-]+$/),
 discountType:z.enum(["PERCENTAGE","FIXED"]),
 discountValue:z.number().int().positive().max(1000000000),
 maxRedemptions:z.number().int().positive().max(1000000).optional().nullable(),
 startsAt:z.iso.datetime().optional().nullable(),
 expiresAt:z.iso.datetime().optional().nullable()
}).refine(v=>v.discountType!=="PERCENTAGE"||v.discountValue<=100,{path:["discountValue"],message:"Percentage discount cannot exceed 100."});
export const registrationSchema=z.object({
 priceTierId:z.string().min(1),
 fullName:z.string().trim().min(2).max(120),
 email:z.string().trim().max(254).pipe(z.email()).transform(v=>v.toLowerCase()),
 phone:z.string().trim().max(30).optional().nullable(),
 whatsappConsent:z.boolean().default(false),
 couponCode:z.string().trim().max(32).optional().nullable()
});
