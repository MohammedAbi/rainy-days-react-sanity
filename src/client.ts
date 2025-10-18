import { createClient } from "@sanity/client";

export const client = createClient({
  projectId: "6teecyf8",
  dataset: "production",
  apiVersion: "2025-01-01",
  useCdn: true,
});
