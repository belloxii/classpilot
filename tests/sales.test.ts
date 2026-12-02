import {afterEach,describe,expect,it,vi} from "vitest";
import {createHmac} from "node:crypto";
import {couponSchema,priceTierSchema,registrationSchema} from "../src/lib/validation/sales";
import {calculateCouponDiscount} from "../src/lib/payments/pricing";
import {verifyPaystackSignature} from "../src/lib/payments/paystack";

describe("sales input validation",()=>{
 it("accepts a free ticket and rejects negative prices",()=>{
  expect(priceTierSchema.safeParse({name:"Free pass",amountKobo:0,isActive:true}).success).toBe(true);
  expect(priceTierSchema.safeParse({name:"Paid pass",amountKobo:-1,isActive:true}).success).toBe(false);
 });
 it("rejects percentage coupons above 100 percent",()=>{
  expect(couponSchema.safeParse({code:"SAVE10",discountType:"PERCENTAGE",discountValue:10}).success).toBe(true);
  expect(couponSchema.safeParse({code:"SAVE101",discountType:"PERCENTAGE",discountValue:101}).success).toBe(false);
 });
 it("normalizes attendee email addresses",()=>{
  const result=registrationSchema.parse({priceTierId:"tier_1",fullName:"Ada Learner",email:" ADA@EXAMPLE.COM "});
  expect(result.email).toBe("ada@example.com");
 });
 it("rejects invalid attendee details",()=>{
  expect(registrationSchema.safeParse({priceTierId:"",fullName:"A",email:"not-an-email"}).success).toBe(false);
 });
});

describe("coupon calculations",()=>{
 it("calculates percentage discounts in whole kobo",()=>expect(calculateCouponDiscount(19999,"PERCENTAGE",15)).toBe(2999));
 it("caps fixed discounts at the ticket price",()=>expect(calculateCouponDiscount(10000,"FIXED",15000)).toBe(10000));
 it("rejects an invalid percentage",()=>expect(()=>calculateCouponDiscount(10000,"PERCENTAGE",101)).toThrow());
});

describe("Paystack webhook signature verification",()=>{
 afterEach(()=>vi.unstubAllEnvs());
 it("accepts the correct SHA-512 HMAC and rejects a different signature",()=>{
  const secret="test-paystack-secret";const body=JSON.stringify({event:"charge.success",data:{reference:"CP_test"}});
  vi.stubEnv("PAYSTACK_SECRET_KEY",secret);
  const signature=createHmac("sha512",secret).update(body).digest("hex");
  expect(verifyPaystackSignature(body,signature)).toBe(true);
  expect(verifyPaystackSignature(body,"0".repeat(128))).toBe(false);
  expect(verifyPaystackSignature(body,null)).toBe(false);
 });
 it("fails closed when the Paystack secret is missing",()=>{
  vi.stubEnv("PAYSTACK_SECRET_KEY","");
  expect(verifyPaystackSignature("{}", "00")).toBe(false);
 });
});
