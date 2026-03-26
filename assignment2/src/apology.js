// Using Ollama locally with Mistral — no API costs, no external dependency
export async function generateApology(customerName, city, weatherDescription) {
  const firstName = customerName.split(" ")[0];

  const res = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "mistral",
      prompt: `Write a short, warm one-sentence apology to a customer named ${firstName} whose order to ${city} is delayed because of ${weatherDescription}. Start with "Hi ${firstName}," and end with appreciation for their patience. Keep it natural, not robotic.`,
      stream: false,
    }),
  });

  if (!res.ok) {
    throw new Error(`Ollama request failed — status ${res.status}`);
  }

  const data = await res.json();
  return data.response.trim();
}
