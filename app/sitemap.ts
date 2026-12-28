import type { MetadataRoute } from "next";
import { url } from "./profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url }];
}
