import { PageTitle } from "@/components/ui/page-title";
import { homeContent } from "@/content/home";

export default function HomePage() {
  return <PageTitle>{homeContent.heading}</PageTitle>;
}
