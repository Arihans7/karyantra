import { getProjects } from "@/lib/work";
import View, { projectMeta } from "@/views/ProjectPage";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getProjects("mr").map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => projectMeta("mr", (await params).slug);

export default async function Page({ params }: Props) {
  return <View locale="mr" slug={(await params).slug} />;
}
