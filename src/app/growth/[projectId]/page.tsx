import {notFound} from "next/navigation";
import {db} from "@/lib/db";
import {PublicGrowthPage} from "@/components/growth/public-growth-page";
export const dynamic="force-dynamic";
export default async function PublicGrowthProjectPage({params}:{params:Promise<{projectId:string}>}){
 const {projectId}=await params;
 const project=await db.growthProject.findFirst({where:{id:projectId,status:"ACTIVE",publicPageEnabled:true},include:{organization:{select:{name:true}}}});
 if(!project)notFound();
 return <PublicGrowthPage project={{id:project.id,name:project.name,description:project.description,offer:project.offer,audience:project.audience,headline:project.conversionHeadline,conversionDescription:project.conversionDescription,cta:project.conversionCta,whatsappJoinUrl:project.whatsappJoinUrl,conversionUrl:project.conversionUrl,organizationName:project.organization.name}}/>;
}
