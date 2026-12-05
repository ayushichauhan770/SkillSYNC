/**
 * Simulated resume step.
 * The uploaded PDF is validated on the client and is not parsed.
 * A future endpoint such as POST /api/resume can replace runSampleAnalysis.
 */
import { SAMPLE_DETECTED_SKILLS } from "../data/sampleProfile";
import { validateResumeFile } from "../utils/validation";

export function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export async function runSampleAnalysis(file) {
  const error = validateResumeFile(file);
  if (error) return { ok: false, error };
  await wait(1400);
  return {
    ok: true,
    resume: {
      fileName: file.name,
      fileSize: file.size,
      uploadedAt: Date.now(),
    },
    detectedSkills: SAMPLE_DETECTED_SKILLS,
    notice: "Sample skill profile attached. The PDF itself was not read.",
  };
}
