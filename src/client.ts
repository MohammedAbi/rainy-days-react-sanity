// import sanityClient from "@sanity/client";

// export default sanityClient({
//   projectId: "z23b5m4k",
//   dataset: "production",
// });
import { createClient } from "@sanity/client";

export default createClient({
  projectId: "z23b5m4k",
  dataset: "production",
  useCdn: true,
  apiVersion: "2025-01-01",
});
