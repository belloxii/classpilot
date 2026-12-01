import {db} from "@/lib/db";
import {getCurrentUser} from "@/lib/auth/session";
import {hasPermission,type OrganizationAction} from "@/lib/auth/permissions";
export async function getOrganizationAccess(slug:string,action:OrganizationAction="view_workspace"){
 const user=await getCurrentUser();
 if(!user)return {ok:false as const,status:401,message:"Authentication required."};
 const organization=await db.organization.findUnique({where:{slug},select:{id:true,name:true,slug:true}});
 if(!organization)return {ok:false as const,status:404,message:"Workspace not found."};
 const membership=await db.membership.findUnique({where:{userId_organizationId:{userId:user.id,organizationId:organization.id}},select:{role:true}});
 if(!membership)return {ok:false as const,status:404,message:"Workspace not found."};
 if(!hasPermission(membership.role,action))return {ok:false as const,status:403,message:"You do not have permission to perform this action."};
 return {ok:true as const,user,organization,role:membership.role};
}