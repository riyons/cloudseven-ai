/**
 * CloudSeven AI Engineering Master Plan
 * Phase 01 - Chapter 1.1
 *
 * Demonstrating model context and application architecture.
 *
 * This experiment uses a simulated language model.
 * No external AI API calls are performed.
 */

// Application instructions
const SYSTEM_PROMPT = `
You are Sevi, an intelligent airline assistant.

Use verified flight information when available.
Never invent flight details.
`;

// Synthetic airline data
const flight = {
  flightNumber: "CS101",
  origin: "Kochi",
  destination: "Dubai",
  status: "On Time",
  departure: "6:30 PM",
};

// Simulated language model
async function callLLM(messages) {
  console.log("MODEL CONTEXT:", JSON.stringify(messages, null, 2));
  const contextMessage = messages.find(
    (message) => message.type === "flight_context",
  );

  if (!contextMessage) {
    return {
      role: "assistant",
      content: "I don't have access to the current flight status.",
    };
  }

  const data = JSON.parse(contextMessage.content);

  return {
    role: "assistant",
    content: `Flight ${data.flightNumber} from ${data.origin} to ${data.destination} is currently ${data.status.toLowerCase()}. Its listed departure time is ${data.departure}.`,
  };
}

// Application layer
async function askSevi(question, includeFlightContext = false) {
  const messages = [
    {
      role: "system",
      content: SYSTEM_PROMPT,
    },
  ];

  if (includeFlightContext) {
    messages.push({
      role: "user",
      type: "flight_context",
      content: JSON.stringify(flight),
    });
  }

  messages.push({
    role: "user",
    content: question,
  });

  return await callLLM(messages);
}

// Application entry point
async function main() {
  const question = "What is the status of flight CS101?";

  console.log("EXPERIMENT 1: Without flight context");
  console.log("Passenger:", question);

  const response1 = await askSevi(question);

  console.log("Sevi:", response1.content);

  console.log("\n------------------------------\n");

  console.log("EXPERIMENT 2: With flight context");
  console.log("Passenger:", question);

  const response2 = await askSevi(question, true);

  console.log("Sevi:", response2.content);
}

main().catch(console.error);
