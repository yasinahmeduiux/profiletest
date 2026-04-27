// Future dynamic support (optional)

// Example: calculate years of service dynamically
const joiningDate = new Date("2020-01-10");
const today = new Date();

const years = ((today - joiningDate) / (1000 * 60 * 60 * 24 * 365)).toFixed(1);

// You can inject dynamically later if needed
console.log("Years of Service:", years);