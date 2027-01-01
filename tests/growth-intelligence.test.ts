import {describe,expect,it} from "vitest";
import {buildGrowthRecommendations} from "../src/lib/growth/intelligence";
const base={objective:"GENERATE_LEADS",pageViews:100,ctaClicks:20,whatsappClicks:0,leadSubmissions:8,leads:12,qualifiedLeads:5,openFollowUps:0,failedPosts:0,approvedAssets:0,scheduledPosts:0,publishedPosts:0};
describe("Growth Intelligence",()=>{
 it("flags low CTA rate with its evidence",()=>{const r=buildGrowthRecommendations({...base,ctaClicks:2});expect(r.find(x=>x.code==="LOW_CTA_RATE")?.evidence.pageViews).toBe(100);});
 it("does not infer form abandonment from very few clicks",()=>expect(buildGrowthRecommendations({...base,ctaClicks:2,leadSubmissions:0}).some(x=>x.code==="LOW_LEAD_COMPLETION")).toBe(false));
 it("uses CRM qualification data",()=>expect(buildGrowthRecommendations({...base,qualifiedLeads:1}).some(x=>x.code==="LOW_LEAD_QUALIFICATION")).toBe(true));
 it("flags follow-up backlog and failed posts",()=>{const r=buildGrowthRecommendations({...base,openFollowUps:13,failedPosts:1});expect(r.find(x=>x.code==="FOLLOW_UP_BACKLOG")?.priority).toBe("HIGH");expect(r.some(x=>x.code==="FAILED_SOCIAL_POSTS")).toBe(true);});
 it("does not count WhatsApp invite clicks as joins",()=>expect(buildGrowthRecommendations({...base,objective:"GROW_WHATSAPP_COMMUNITY",whatsappClicks:7}).find(x=>x.code==="WHATSAPP_JOIN_VERIFICATION_GAP")?.evidence.whatsappInviteClicks).toBe(7));
 it("does not invent attributed revenue",()=>expect(buildGrowthRecommendations({...base,objective:"SELL_PRODUCT_SERVICE",leads:9}).some(x=>x.code==="SALES_ATTRIBUTION_GAP")).toBe(true));
});
