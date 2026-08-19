require("./kill-port");

const { spawn } = require("child_process");

const port = process.env.PORT || "3000";

const child = spawn("npx", ["next", "dev", "--port", port], {
  stdio: "inherit",
  shell: true,
  env: process.env,
});

child.on("exit", (code) => {
  process.exit(code ?? 0);
});
