const { execSync } = require("child_process");

const port = Number(process.argv[2] || process.env.PORT || 3000);

function killPort(targetPort) {
  if (!Number.isInteger(targetPort) || targetPort < 1 || targetPort > 65535) {
    console.error(`Invalid port: ${targetPort}`);
    process.exit(1);
  }

  try {
    if (process.platform === "win32") {
      const output = execSync(`netstat -ano | findstr :${targetPort}`, {
        encoding: "utf8",
        stdio: ["pipe", "pipe", "ignore"],
      });

      const pids = new Set(
        output
          .split("\n")
          .filter((line) => line.includes("LISTENING"))
          .map((line) => line.trim().split(/\s+/).pop())
          .filter((pid) => pid && pid !== "0"),
      );

      if (pids.size === 0) {
        console.log(`Port ${targetPort} is free.`);
        return;
      }

      for (const pid of pids) {
        execSync(`taskkill /PID ${pid} /F`, { stdio: "ignore" });
        console.log(`Killed process ${pid} on port ${targetPort}`);
      }
      return;
    }

    execSync(`lsof -ti tcp:${targetPort} | xargs kill -9`, { stdio: "ignore" });
    console.log(`Freed port ${targetPort}`);
  } catch {
    console.log(`Port ${targetPort} is free.`);
  }
}

killPort(port);
