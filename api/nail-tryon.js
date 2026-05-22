// api/nail-tryon.js
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { imageBase64, prompt, negative_prompt, strength } = req.body;
  if (!imageBase64 || !prompt) return res.status(400).json({ error: "Faltan parámetros" });
  const REPLICATE_API_KEY = process.env.REPLICATE_API_KEY;
  if (!REPLICATE_API_KEY) return res.status(500).json({ error: "API key no configurada" });

  // Parámetros: si vienen del análisis custom los usa, si no usa defaults del catálogo
  const promptStrength = strength ?? 0.55;
  const negPrompt = negative_prompt || "deformed fingers, extra fingers, missing fingers, blurry, changed skin tone, changed background, jewelry, rings, watermark, ugly, bad anatomy";

  try {
    const createRes = await fetch("https://api.replicate.com/v1/predictions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${REPLICATE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        version: "7762fd07cf82c948538e41f63f77d685e02b063e37e496e96eefd46c929f9bdc",
        input: {
          image: imageBase64,
          prompt: `same hand, same person, same skin tone, same background. ${prompt}`,
          negative_prompt: negPrompt,
          prompt_strength: promptStrength,
          num_inference_steps: 60,
          guidance_scale: 12,
          scheduler: "K_EULER_ANCESTRAL",
          seed: Math.floor(Math.random() * 9999999),
        }
      }),
    });

    const prediction = await createRes.json();
    if (!createRes.ok) throw new Error(prediction.detail || "Error");

    let result = prediction;
    let attempts = 0;
    while (result.status !== "succeeded" && result.status !== "failed" && attempts < 40) {
      await new Promise(r => setTimeout(r, 2000));
      const pollRes = await fetch(`https://api.replicate.com/v1/predictions/${result.id}`, {
        headers: { "Authorization": `Bearer ${REPLICATE_API_KEY}` }
      });
      result = await pollRes.json();
      attempts++;
    }

    if (result.status !== "succeeded") throw new Error("No se pudo procesar. Intenta con foto más clara.");
    const outputUrl = Array.isArray(result.output) ? result.output[0] : result.output;
    return res.status(200).json({ outputUrl });

  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({ error: error.message || "Error interno" });
  }
}
