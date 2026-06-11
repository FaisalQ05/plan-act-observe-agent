import { ChatController } from "src/modules/chat/controller/chat.controller";

export function createContainer() {
  const chatController = new ChatController();
  return {
    chatController,
  };
}
