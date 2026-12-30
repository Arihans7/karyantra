import { getServices } from "@/lib/services";
import View, { serviceMeta } from "@/views/Service";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getServices("en").map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => serviceMeta("en", (await params).slug);

export default async function Page({ params }: Props) {
  return <View locale="en" slug={(await params).slug} />;
}
