import { createClient } from "@sanity/client";

export const client = createClient({
  projectId: "uai1333q",
  dataset: "production",
  useCdn: false, // set to `true` to fetch from edge cache
  apiVersion: "2022-01-12",
});
