import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";

const app = express();

app.use(express.json());

app.get("/", (_: Request, res: Response) => {
  res.status(500).send("hello from express");
});

app.get("/about", (_: Request, res: Response) => {
  res.send("hello from about path");
});

app.get("/about/me", (_: Request, res: Response) => {
  res.send("hello from about me path");
});

// /contact  => hello from contact path
app.get("/contact", (_: Request, res: Response) => {
  // text
  res.send("hello from contact path");
});

// response type

app.get("/response/json", (_: Request, res: Response) => {
  res.status(200).json({ message: "ok" });
});
app.get("/response/text", (_: Request, res: Response) => {
  res.status(200).send("text");
});
app.get("/response/end", (_: Request, res: Response) => {
  res.status(204).end();
});
app.get("/response/redirect", (_: Request, res: Response) => {
  res.redirect("https://www.google.com");
});

// methods

// post
app.post("/method/post", (_: Request, res: Response) => {
  res.status(200).json({ msg: "this is a POST request" });
});
// put
app.put("/method/put", (_: Request, res: Response) => {
  res.status(200).json({ msg: "this is a PUT request" });
});
// patch
app.patch("/method/patch", (_: Request, res: Response) => {
  res.status(200).json({ msg: "this is a PATCH request" });
});
// delete
app.delete("/method/delete", (_: Request, res: Response) => {
  res.status(200).json({ msg: "this is a DELETE request" });
});
// all
app.all("/method/all", (_: Request, res: Response) => {
  res.status(200).json({ msg: "this is a ALL request" });
});
// USE
app.use("/method/use", (_: Request, res: Response) => {
  res.status(200).json({ msg: "this is a USE request" });
});

// query

app.get("/query", (req: Request, res: Response) => {
  const name = req.query.name;
  const age = req.query.age ?? "unknown";
  console.log("name", name);
  res.json({
    msg: "ok",
    name: name,
    age: age,
  });
});

// param

app.get("/user/:id/room/:roomId/:bookId", (req: Request, res: Response) => {
  const userId = req.params.id;
  const roomId = req.params.roomId;
  const bookId = req.params.bookId;
  res.json({
    msg: "ok",
    userId: userId,
    roomId: roomId,
    bookId,
  });
});

// body

app.post("/body", (req: Request, res: Response) => {
  const body = req.body ?? "NOT FOUND BODY";
  res.json({
    msg: "ok",
    body: body,
  });
});

// not found
// app.use((_: Request, res: Response, next: NextFunction) => {
//   // res.status(200).json({ msg: "NOT FOUND" });
//   next(new Error("NOT FOUND"));
// });

app.listen(8000, (err) => {
  if (err) return console.log(err);
  console.log(`server is running on port: 8000`);
});
