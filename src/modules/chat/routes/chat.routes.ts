// src/modules/auth/auth.routes.ts

import { Router, type Router as ExpressRouter } from "express";

import { ChatController } from "../controller/chat.controller";

export const createChatRoutes = (controller: ChatController): ExpressRouter => {
  const router = Router();
  router.post("/ask", controller.ask);
  return router;
};
