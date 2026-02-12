// This is our MAGIC SPELL!
export default function handler(request, response) {
  return response.status(200).json({
    message: "🎉 MY FIRST MAGIC CLOUD FUNCTION!",
    createdBy: "Your Name Here",  // ← Change this to YOUR name!
    timestamp: new Date().toISOString(),
    magicPowers: [
      "Runs in the cloud",
      "No server to manage",
      "Scales automatically",
      "Costs ₹0 for small use"
    ],
    secretMessage: "I'm learning DevOps!",
    nextStep: "Try adding ?name=YourName to the URL"
  });
}