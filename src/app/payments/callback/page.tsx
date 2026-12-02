import {PaymentResult} from "@/components/payments/payment-result";
export default async function PaymentCallbackPage({searchParams}:{searchParams:Promise<{reference?:string;free?:string}>}){
 const params=await searchParams;
 return <PaymentResult reference={params.reference??null} free={params.free==="1"}/>;
}
