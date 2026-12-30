import { getProjects } from "@/lib/work";
import View, { projectMeta } from "@/views/ProjectPage";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getProjects("en").map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => projectMeta("en", (await params).slug);

export default async function Page({ params }: Props) {
  return <View locale="en" slug={(await params).slug} />;
}
