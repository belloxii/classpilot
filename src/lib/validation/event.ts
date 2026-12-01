import {z} from "zod";
export const createEventSchema=z.object({
 title:z.string().trim().min(3).max(120),description:z.string().trim().max(5000).optional().nullable(),
 deliveryMode:z.enum(["ONLINE","WHATSAPP","HYBRID","IN_PERSON"]).default("ONLINE"),
 timezone:z.string().trim().min(1).max(80).default("Africa/Lagos"),
 startsAt:z.iso.datetime().optional().nullable(),endsAt:z.iso.datetime().optional().nullable(),
 capacity:z.number().int().positive().max(1000000).optional().nullable()
});
export const updateEventSchema=createEventSchema.partial().extend({status:z.enum(["DRAFT","PUBLISHED","CANCELLED","COMPLETED"]).optional()});