// src/server.ts

import app from "./app";
import { env, logger } from "../config";
import { connectDB } from "src/common/database/connect";

const start = async () => {
  try {
    await connectDB();
    const server = app.listen(env.PORT, () => {
      logger.info(`🚀 Server running on port ${env.PORT} [${env.NODE_ENV}]`);
    });

    const shutdown = async () => {
      logger.info("Shutting down...");

      server.close(async () => {
        process.exit(0);
      });
    };

    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  } catch (error) {
    logger.error(`Failed to start server: ${error}`);
    process.exit(1);
  }
};

start();
