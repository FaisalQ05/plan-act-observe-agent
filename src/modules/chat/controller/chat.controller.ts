import { Request, Response } from "express";
import { asyncHandler } from "src/common/utils/async-handler";
import { sendResponse } from "src/common/utils/response";
import { chatService } from "../service/chat.service";

export class ChatController {
  ask = asyncHandler(async (req: Request, res: Response) => {
    const { message } = req.body;

    const result = await chatService(message);

    return sendResponse(res, {
      data: result,
      message: "Success",
      statusCode: 200,
    });
  });
}
