import type { MetadataRoute } from "next";
import { SITE_URL, INDEXABLE } from "@/lib/site-config";
export default function robots(): MetadataRoute.Robots {
  return INDEXABLE ? {rules: {userAgent:"*",allow:"/"},sitemap: SITE_URL+"/sitemap.xml"} : {rules:{userAgent:"*",allow:"/"}};
}
