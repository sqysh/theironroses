import { siteContent, siteIsLive } from "../../constants/site-data";

export async function getSiteContent() {
  return {
    content: siteContent,
    isLive: siteIsLive,
  };
}
