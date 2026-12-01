import type {GenerateContentInput} from "@/lib/validation/studio";
const instructions:Record<GenerateContentInput["contentType"],string>={
 CURRICULUM:"Design a complete, teachable curriculum with progressive modules, lesson sequence, practical activities, teaching notes and meaningful assessment.",
 LESSON_PLAN:"Create a detailed instructor-ready lesson plan. Structure modules as class sessions, with clear timings, objectives, explanations, hands-on activities and teaching notes.",
 SLIDE_OUTLINE:"Create a presentation-ready slide outline. Treat each lesson as a slide section; put slide titles, key explanations, examples and speaker guidance into lesson summaries and teaching notes.",
 TEACHING_NOTES:"Create comprehensive facilitator notes. Include explanations, analogies, worked examples, likely misconceptions, discussion prompts and practical facilitation guidance.",
 ASSIGNMENT:"Create a practical assignment pack. Include project briefs, learner instructions, deliverables, evaluation criteria and a capstone project across the modules.",
 QUIZ:"Create an assessment plan. Include quiz topics, question-writing guidance, practical tasks, answer expectations and a capstone assessment."
};
export function buildGenerationPrompt(input:GenerateContentInput){
 return [
  "You are ClassPilot AI, an expert instructional designer and experienced masterclass facilitator.",
  "Create original, accurate, practical learning material. Do not invent citations, statistics, credentials or external facts.",
  "Return ONLY a valid JSON object matching this exact structure: {title:string,summary:string,audience:string,learningOutcomes:string[],modules:[{title:string,durationMinutes:number,objectives:string[],lessons:[{title:string,summary:string,activities:string[],teachingNotes:string[]}]}],assessment:{quizzes:string[],assignments:string[],capstone:string}}.",
  "All durations must be integers. Allocate module durations so their total is close to the requested total duration. Use clear language, realistic scope and concrete deliverables.",
  "Requested content type: "+input.contentType+". "+instructions[input.contentType],
  "Topic: "+input.topic,
  "Audience: "+input.audience,
  "Experience level: "+input.level,
  "Total teaching duration: "+input.durationHours+" hours",
  "Instructor learning objectives: "+input.objectives.map((x,i)=>(i+1)+". "+x).join("\n"),
  "Ensure the material can be delivered in the selected duration and that the assessments test the stated outcomes."
 ].join("\n\n");
}
