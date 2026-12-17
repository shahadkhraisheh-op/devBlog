import AboutContent from "@/app/about/component/aboutContent/AboutContant";
import { requireUser } from "@/app/lib/server-api";
export default async function AboutPage() {
  await requireUser();
  return <AboutContent />;
}
