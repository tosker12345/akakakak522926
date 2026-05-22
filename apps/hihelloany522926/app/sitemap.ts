
import { MetadataRoute } from "next";
import { env } from "@hihelloany522926/env/env.client";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${env.clientHttpUri}`, lastModified: new Date() },
    //
  ];
}
  