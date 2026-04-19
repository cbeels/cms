import OpenAI from "openai";

export async function generateLogo(style?: string): Promise<Buffer> {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  const prompt =
    style ||
    "A professional logo for 'CoffeeMaker Studios', a digital creative agency. " +
    "Incorporate a stylized coffee cup or coffee bean motif. " +
    "Modern, bold, clean design. Warm brown and cream color palette (#6f4e37, #c8a97e). " +
    "Minimalist flat design suitable for a tech-creative brand. " +
    "White background. No text in the image — pure logomark icon only.";

  const response = await openai.images.generate({
    model: "gpt-image-1",
    prompt,
    n: 1,
    size: "1024x1024",
    quality: "high",
  });

  const b64 = response.data?.[0]?.b64_json;
  if (!b64) throw new Error("OpenAI returned no image data");

  return Buffer.from(b64, "base64");
}
