import express, { Response, Request } from "express";

const app = express();

app.get("/", (req: Request, res: Response) => {
    console.log("welcome the server is running well, is it true");
    res.status(200).json({
        message: "we come the tour Management system"
    })
})

export default app;

