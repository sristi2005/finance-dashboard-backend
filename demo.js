// demo.js
// Run this script using `node demo.js` to demonstrate the API functionality!

async function runDemo() {
  console.log("🚀 Starting Finance Backend Demo...\n");

  // 1. Fetch Users as Admin
  console.log("👉 1. Fetching users as an 'admin'");
  let res = await fetch("http://localhost:3000/users", {
    headers: { "X-User-Role": "admin" }
  });
  console.log("Response:", await res.json());
  console.log("--------------------------------------------------\n");

  // 2. Create a Record as Admin
  console.log("👉 2. Creating a new income record as an 'admin'");
  res = await fetch("http://localhost:3000/records", {
    method: "POST",
    headers: { 
      "X-User-Role": "admin",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ amount: 2000, type: "income", category: "freelance", notes: "Website project" })
  });
  console.log("Response:", await res.json());
  console.log("--------------------------------------------------\n");

  // 3. View Dashboard as Analyst
  console.log("👉 3. Fetching Dashboard Summary as an 'analyst'");
  res = await fetch("http://localhost:3000/dashboard/summary", {
    headers: { "X-User-Role": "analyst" }
  });
  console.log("Response:", await res.json());
  console.log("--------------------------------------------------\n");

  // 4. Try Unauthorized Action (Security Demo)
  console.log("👉 4. Trying to view Dashboard as a 'viewer' (Should be blocked!)");
  res = await fetch("http://localhost:3000/dashboard/summary", {
    headers: { "X-User-Role": "viewer" }
  });
  console.log("Response Status:", res.status);
  console.log("Response Error:", await res.json());
  console.log("--------------------------------------------------\n");

  console.log("✅ Demo completed successfully!");
}

runDemo();
