import { getIndustries } from "@/lib/industries";
import View, { industryMeta } from "@/views/IndustryPage";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getIndustries("en").map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => industryMeta("en", (await params).slug);

export default async function Page({ params }: Props) {
  return <View locale="en" slug={(await params).slug} />;
}
