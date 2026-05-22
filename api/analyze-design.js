// api/analyze-design.js
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { imageBase64, mediaType } = req.body;
  if (!imageBase64) return res.status(400).json({ error: "Falta la imagen" });

  const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
  if (!ANTHROPIC_API_KEY) return res.status(500).json({ error: "API key no configurada" });

  try {
    const base64Data = imageBase64.includes(",") ? imageBase64.split(",")[1] : imageBase64;
    const imgMediaType = mediaType || "image/jpeg";

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-opus-4-5",
        max_tokens: 600,
        system: `Eres un experto mundial en nail art y Stable Diffusion. Analiza la imagen de uñas con máximo detalle y responde SOLO en JSON válido, sin markdown ni backticks ni texto extra.

Formato exacto:
{"label":"nombre del diseño en español (2-4 palabras)","prompt":"...","negative_prompt":"...","strength":0.0}

Reglas para el prompt (en inglés, muy técnico y detallado):
- Empieza SIEMPRE con: "close-up of hand with fingernails painted,"
- Describe el COLOR EXACTO con nombre técnico (ej: deep burgundy wine red, nude beige rose, chrome silver mirror)
- Describe el ACABADO: glossy high-shine / matte flat / satin / chrome mirror / glitter shimmer / pearl iridescent / velvet
- Describe la FORMA de uña: square / oval / almond / stiletto / coffin / round
- Describe TODO el nail art: líneas, flores, puntos, degradado, ombre, piedras, láminas, foil, geometría, animal print, etc.
- Si hay múltiples uñas con diseños distintos (accent nail), descríbelas una por una
- Termina con: "same hand same skin tone same background, professional nail salon photo, photorealistic, 8k, sharp focus, studio lighting"

Reglas para negative_prompt (en inglés):
- Siempre incluye: "deformed fingers, extra fingers, missing fingers, blurry nails, changed skin tone, changed background, ugly hands, bad anatomy, watermark, low quality"

Reglas para strength (número entre 0.45 y 0.75):
- Diseño simple (color sólido, french): 0.5
- Diseño con nail art moderado (flores, líneas): 0.62
- Diseño muy elaborado (glitter, chrome, múltiples elementos): 0.70`,

        messages: [{
          role: "user",
          content: [
            {
              type: "image",
              source: { type: "base64", media_type: imgMediaType, data: base64Data }
            },
            {
              type: "text",
              text: "Analiza con máximo detalle este diseño de uñas y genera el JSON."
            }
          ]
        }]
      })
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error?.message || `Error Anthropic: ${response.status}`);
    }

    const data = await response.json();
    const text = data.content?.find(b => b.type === "text")?.text || "";
    const clean = text.replace(/```json|```/g, "").trim();

    let parsed;
    try {
      parsed = JSON.parse(clean);
    } catch {
      const match = clean.match(/\{[\s\S]*\}/);
      if (match) parsed = JSON.parse(match[0]);
      else throw new Error("Respuesta inválida de la IA");
    }

    if (!parsed.label || !parsed.prompt) throw new Error("La IA no pudo identificar el diseño");

    return res.status(200).json({
      label: parsed.label,
      prompt: parsed.prompt,
      negative_prompt: parsed.negative_prompt || "deformed fingers, extra fingers, missing fingers, blurry, changed skin tone, changed background, watermark, bad anatomy",
      strength: parsed.strength || 0.62,
    });

  } catch (error) {
    console.error("Error analyze-design:", error);
    return res.status(500).json({ error: error.message || "Error interno al analizar" });
  }
}
