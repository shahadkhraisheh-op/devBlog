import { getCurrentUser } from "@/app/lib/server-api";
import NavContent from "./NavContent";

export default async function Nav() {
  const user = await getCurrentUser();

  return <NavContent user={user} />;
}
