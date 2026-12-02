export function calculateCouponDiscount(amountKobo:number,discountType:"PERCENTAGE"|"FIXED",discountValue:number){
 if(!Number.isSafeInteger(amountKobo)||amountKobo<0)throw new Error("Invalid ticket amount.");
 if(!Number.isSafeInteger(discountValue)||discountValue<1)throw new Error("Invalid coupon value.");
 if(discountType==="PERCENTAGE"&&discountValue>100)throw new Error("Percentage discount cannot exceed 100.");
 return discountType==="PERCENTAGE"?Math.floor(amountKobo*discountValue/100):Math.min(amountKobo,discountValue);
}
