import { getIndustries } from "@/lib/industries";
import View, { industryMeta } from "@/views/IndustryPage";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getIndustries("mr").map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => industryMeta("mr", (await params).slug);

export default async function Page({ params }: Props) {
  return <View locale="mr" slug={(await params).slug} />;
}
