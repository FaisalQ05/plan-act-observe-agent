// src/app.ts

import express, { type Express } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import { corsOptions } from "../config/cors";
import { notFoundMiddleware } from "../common/middlewares/notFound.middleware";
import { errorMiddleware } from "../common/middlewares/error.middleware";
import { createChatRoutes } from "src/modules/chat/routes/chat.routes";
import { createContainer } from "./container";

const app: Express = express();

app.set("trust proxy", true);

// Core middlewares
app.use(helmet());
app.use(cors(corsOptions));

// rate limit (global)
// app.use(apiLimiter);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(cookieParser());

// Health check
app.get("/health", (_req, res) => res.json({ status: "ok" }));

const container = createContainer();

app.use("/chat", createChatRoutes(container.chatController));

// Error handling (must be last)
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
