import { handleSubmission } from "@/lib/submission";
import { demoSchema } from "@/lib/validation";

export const POST = (request: Request) =>
  handleSubmission(request, demoSchema, "New demo request");
