import { handleSubmission } from "@/lib/submission";
import { contactSchema } from "@/lib/validation";

export const POST = (request: Request) =>
  handleSubmission(request, contactSchema, "New website enquiry");
