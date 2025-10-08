function generatePatterns() {
  const n = parseInt(document.getElementById("rows").value);
  const outputDiv = document.getElementById("output");
  if (!n || n <= 0) {
    outputDiv.textContent = "Please enter a valid positive number.";
    return;
  }

  let output = "";

  // 1. Half Pyramid
  output += "1. Half Pyramid:\n";
  for (let i = 1; i <= n; i++) {
    output += "* ".repeat(i) + "\n";
  }
  output += "\n";

  // 2. Inverted Half Pyramid
  output += "2. Inverted Half Pyramid:\n";
  for (let i = n; i >= 1; i--) {
    output += "* ".repeat(i) + "\n";
  }
  output += "\n";

  // 3. Full Pyramid
  output += "3. Full Pyramid:\n";
  for (let i = 1; i <= n; i++) {
    output += " ".repeat(n - i) + "*".repeat(2 * i - 1) + "\n";
  }
  output += "\n";

  // 4. Inverted Full Pyramid
  output += "4. Inverted Full Pyramid:\n";
  for (let i = n; i >= 1; i--) {
    output += " ".repeat(n - i) + "*".repeat(2 * i - 1) + "\n";
  }
  output += "\n";

  // 5. Diamond
  output += "5. Diamond Pattern:\n";
  for (let i = 1; i <= n; i++) {
    output += " ".repeat(n - i) + "*".repeat(2 * i - 1) + "\n";
  }
  for (let i = n - 1; i >= 1; i--) {
    output += " ".repeat(n - i) + "*".repeat(2 * i - 1) + "\n";
  }
  output += "\n";

  // 6. Hollow Pyramid
  output += "6. Hollow Pyramid:\n";
  for (let i = 1; i <= n; i++) {
    output += " ".repeat(n - i);
    for (let j = 1; j <= 2 * i - 1; j++) {
      if (j === 1 || j === 2 * i - 1 || i === n) output += "*";
      else output += " ";
    }
    output += "\n";
  }
  output += "\n";

  // 7. Butterfly Pattern
  output += "7. Butterfly Pattern:\n";
  for (let i = 1; i <= n; i++) {
    output += "*".repeat(i) + " ".repeat(2 * (n - i)) + "*".repeat(i) + "\n";
  }
  for (let i = n; i >= 1; i--) {
    output += "*".repeat(i) + " ".repeat(2 * (n - i)) + "*".repeat(i) + "\n";
  }

  outputDiv.textContent = output;
}
