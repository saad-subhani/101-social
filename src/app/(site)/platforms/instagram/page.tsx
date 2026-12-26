import type { Metadata } from "next";
import { PlatformDetail } from "@/components/routes/PlatformDetail/PlatformDetail";
import { getPlatform } from "@/content/platforms";

const platform = getPlatform("instagram");

export const metadata: Metadata = {
  title: platform.name,
  description: `${platform.summary} Draft platform page — pending owner approval.`,
};

export default function InstagramPage() {
  return <PlatformDetail platform={platform} />;
}
