import { OrganizationRole } from "@prisma/client";
export type OrganizationAction = "manage_settings"|"manage_members"|"create_event"|"edit_event"|"delete_event"|"create_content"|"manage_design"|"publish_page"|"manage_sales"|"manage_sessions"|"manage_communications"|"manage_leads"|"manage_growth"|"view_workspace";
const permissions: Record<OrganizationRole,OrganizationAction[]> = {
 OWNER:["manage_settings","manage_members","create_event","edit_event","delete_event","create_content","manage_design","publish_page","manage_sales","manage_sessions","manage_communications","manage_leads","manage_growth","view_workspace"],
 ADMIN:["manage_settings","manage_members","create_event","edit_event","delete_event","create_content","manage_design","publish_page","manage_sessions","manage_communications","manage_growth","view_workspace"],
 INSTRUCTOR:["create_event","edit_event","delete_event","create_content","manage_design","publish_page","manage_sessions","manage_communications","manage_growth","view_workspace"],
 ASSISTANT:["view_workspace"]
};
export function hasPermission(role:OrganizationRole,action:OrganizationAction):boolean{return permissions[role].includes(action);}
