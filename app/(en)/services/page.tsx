import View, { servicesMeta } from "@/views/Services";

export const metadata = servicesMeta("en");

export default function Page() {
  return <View locale="en" />;
}
