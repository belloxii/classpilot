import {describe,expect,it} from "vitest";
import {getObjectiveMetrics} from "../src/lib/growth/analytics";

const sample={
 pageViews:120,ctaClicks:30,whatsappClicks:18,leads:12,qualifiedLeads:5,
 contactedLeads:7,whatsappOptIns:8,registeredLeads:2,activeNurture:4
};

describe("objective-aware Growth Project analytics",()=>{
 it("separates WhatsApp invite clicks and opt-ins from verified joins",()=>{
  const metrics=getObjectiveMetrics("GROW_WHATSAPP_COMMUNITY",sample);
  expect(metrics.find(x=>x.key==="inviteClicks")?.value).toBe(18);
  expect(metrics.find(x=>x.key==="optIns")?.value).toBe(8);
  expect(metrics.find(x=>x.key==="verifiedJoins")?.value).toBeNull();
 });
 it("never invents sales or attributed revenue",()=>{
  const metrics=getObjectiveMetrics("SELL_PRODUCT_SERVICE",sample);
  expect(metrics.find(x=>x.key==="purchases")?.value).toBeNull();
  expect(metrics.find(x=>x.key==="revenue")?.value).toBeNull();
  expect(metrics.find(x=>x.key==="qualified")?.value).toBe(5);
 });
 it("labels awareness page views as first-party and leaves social reach unavailable",()=>{
  const metrics=getObjectiveMetrics("CREATE_AWARENESS",sample);
  expect(metrics.find(x=>x.key==="pageViews")?.value).toBe(120);
  expect(metrics.find(x=>x.key==="socialReach")?.value).toBeNull();
 });
 it("reports the CRM lead pipeline for lead generation",()=>{
  const metrics=getObjectiveMetrics("GENERATE_LEADS",sample);
  expect(metrics.map(x=>x.value)).toEqual([12,5,7]);
 });
 it("does not confuse CRM registered status with canonical training registrations",()=>{
  const metrics=getObjectiveMetrics("HOST_TRAINING",sample);
  expect(metrics.find(x=>x.key==="registeredLeads")?.value).toBe(2);
  expect(metrics.find(x=>x.key==="eventRegistrations")?.value).toBeNull();
  expect(metrics.find(x=>x.key==="attendance")?.value).toBeNull();
 });
 it("reports nurture enrollments but not unverified community membership",()=>{
  const metrics=getObjectiveMetrics("BUILD_COMMUNITY",sample);
  expect(metrics.find(x=>x.key==="nurture")?.value).toBe(4);
  expect(metrics.find(x=>x.key==="members")?.value).toBeNull();
 });
});
