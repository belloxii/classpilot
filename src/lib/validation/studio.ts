import {z} from "zod";
export const contentTypes=["CURRICULUM","LESSON_PLAN","SLIDE_OUTLINE","TEACHING_NOTES","ASSIGNMENT","QUIZ"] as const;
export const generateContentSchema=z.object({
 projectId:z.string().cuid().optional(),
 topic:z.string().trim().min(5).max(180),
 audience:z.string().trim().min(3).max(180),
 level:z.enum(["BEGINNER","INTERMEDIATE","ADVANCED"]),
 durationHours:z.number().int().min(1).max(40),
 objectives:z.array(z.string().trim().min(3).max(180)).min(1).max(8),
 contentType:z.enum(contentTypes).default("CURRICULUM")
});
export const generatedContentSchema=z.object({
 title:z.string().min(3).max(180),
 summary:z.string().min(20).max(2000),
 audience:z.string().min(3).max(300),
 learningOutcomes:z.array(z.string().min(5).max(300)).min(2).max(12),
 modules:z.array(z.object({
  title:z.string().min(3).max(180),
  durationMinutes:z.number().int().min(5).max(240),
  objectives:z.array(z.string().min(5).max(300)).min(1).max(8),
  lessons:z.array(z.object({
   title:z.string().min(3).max(180),
   summary:z.string().min(10).max(1200),
   activities:z.array(z.string().min(5).max(500)).min(1).max(8),
   teachingNotes:z.array(z.string().min(5).max(500)).min(1).max(8)
  })).min(1).max(8)
 })).min(1).max(16),
 assessment:z.object({
  quizzes:z.array(z.string().min(5).max(500)).max(12),
  assignments:z.array(z.string().min(5).max(1000)).max(8),
  capstone:z.string().min(10).max(1500)
 })
});
export type GenerateContentInput=z.infer<typeof generateContentSchema>;
export type GeneratedContent=z.infer<typeof generatedContentSchema>;
