import { Router, Request, Response } from "express";
import { getResponse } from "./services/chatbotService";

const router = Router();

router.post("/", (req: Request, res: Response) => {
    const { message } = req.body;

    const reply = getResponse(message);

    res.json({
        reply
    });
});

export default router;