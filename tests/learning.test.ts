import {describe,it,expect} from "vitest";
import {gradeQuiz,moduleInput,lessonInput,quizInput,gradingInput} from "../src/lib/learning/core";
describe("learning content validation",()=>{
 it("requires a useful module title",()=>expect(moduleInput.safeParse({title:"A"}).success).toBe(false));
 it("accepts a published module with sequential access",()=>expect(moduleInput.safeParse({title:"Foundations",status:"PUBLISHED",sequentialAccess:true}).success).toBe(true));
 it("rejects empty lesson content",()=>expect(lessonInput.safeParse({moduleId:"module_1",title:"Intro",content:"",resources:[]}).success).toBe(false));
 it("rejects quiz correct answer indexes outside the option list",()=>expect(quizInput.safeParse({lessonId:"lesson_1",title:"Basics",questions:[{prompt:"Which is right?",options:["A","B"],correctIndex:2}]}).success).toBe(false));
 it("rejects an excessive grade",()=>expect(gradingInput.safeParse({score:-1}).success).toBe(false));
});
describe("quiz grading",()=>{
 const questions=[{options:["A","B"],correctIndex:1},{options:["C","D"],correctIndex:0},{options:["E","F"],correctIndex:1}];
 it("calculates score and percentage from server-owned answer keys",()=>expect(gradeQuiz(questions,[1,1,1])).toEqual({score:2,maxScore:3,percentage:67,correctAnswers:[1,0,1]}));
 it("does not award a score for missing or incorrect answers",()=>expect(gradeQuiz(questions,[]).score).toBe(0));
});
