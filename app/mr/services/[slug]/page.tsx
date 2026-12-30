import { getServices } from "@/lib/services";
import View, { serviceMeta } from "@/views/Service";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getServices("mr").map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => serviceMeta("mr", (await params).slug);

export default async function Page({ params }: Props) {
  return <View locale="mr" slug={(await params).slug} />;
}
