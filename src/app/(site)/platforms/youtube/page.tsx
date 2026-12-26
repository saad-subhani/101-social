import type { Metadata } from "next";
import { PlatformDetail } from "@/components/routes/PlatformDetail/PlatformDetail";
import { getPlatform } from "@/content/platforms";

const platform = getPlatform("youtube");

export const metadata: Metadata = {
  title: platform.name,
  description: `${platform.summary} Draft platform page — pending owner approval.`,
};

export default function YouTubePage() {
  return <PlatformDetail platform={platform} />;
}
