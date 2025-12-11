import cors from "cors";
import dotenv from "dotenv";
import express, { Request, Response } from "express";
import OpenAI from "openai";

dotenv.config();
dotenv.config({ path: "../.env" });

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

if (!OPENAI_API_KEY) {
  throw new Error("OPENAI_API_KEY is not set. Please add it to your environment.");
}

const app = express();
const client = new OpenAI({ apiKey: OPENAI_API_KEY });

app.use(cors());
app.use(express.json({ limit: "5mb" }));

app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ status: "ok" });
});

interface GenerateRequestBody {
  prompt?: string;
  size?: string;
}

type ImageSize =
  | "256x256"
  | "512x512"
  | "1024x1024"
  | "1536x1024"
  | "1024x1536"
  | "1792x1024"
  | "1024x1792"
  | "auto";

app.post("/api/generate", async (req: Request<unknown, unknown, GenerateRequestBody>, res: Response) => {
  const { prompt, size } = req.body;

  if (!prompt || typeof prompt !== "string") {
    return res.status(400).json({ error: "Prompt is required." });
  }

  const allowedSizes: ImageSize[] = [
    "256x256",
    "512x512",
    "1024x1024",
    "1536x1024",
    "1024x1536",
    "1792x1024",
    "1024x1792",
    "auto",
  ];

  const requestedSize = typeof size === "string" ? (size.trim() as ImageSize) : undefined;
  const imageSize: ImageSize = requestedSize && allowedSizes.includes(requestedSize) ? requestedSize : "1024x1024";

  try {
    const response = await client.images.generate({
      model: "gpt-image-1",
      prompt,
      size: imageSize,
      n: 1,
    });

    const [image] = response.data ?? [];
    const base64Image = image?.b64_json;

    if (!base64Image) {
      return res.status(502).json({ error: "No image returned from the model." });
    }

    res.json({ image: `data:image/png;base64,${base64Image}` });
  } catch (error) {
    console.error("Image generation failed", error);
    res.status(500).json({ error: "Failed to generate image. Please try again." });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
