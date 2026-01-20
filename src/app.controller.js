import express from "express";
import mysql2 from "mysql2";
import { checkConnectionDB, checksyncDB } from "./DB/connectionDB.js";
import UserRouter from "./modules/users/user,controller.js";
import PostRouter from "./modules/posts/post.controller.js";
import commentRouter from "./modules/comments/comment.controller.js";
const app = express();

const port = 3000;

const bootstrap = () => {
  app.use(express.json());
  checkConnectionDB();
  checksyncDB();

  app.get("/", (req, res, next) => {
    res.status(200).send("Hello on my app........!");
  });

  // app.get("/users", UserRouter);
  // app.get("/posts", PostRouter);
  // app.get("/comments", commentRouter);
  app.post("/users/signup", UserRouter);
  app.put("/users/:id", UserRouter);
  app.get("/users/ByEmail", UserRouter);
  app.get("/users/:id", UserRouter);

  /************************************************************/

  app.post("/posts", PostRouter);
  app.delete("/posts/:postId", PostRouter);
  app.get("/posts/details", PostRouter);
  app.get("/posts/commentCount", PostRouter);

  /************************************************************/

  app.post("/comments", commentRouter);
  app.post("/comments/findOrCreate", commentRouter);
  app.patch("/comments/:commentId", commentRouter);
  app.get("/comments", commentRouter);
  app.get("/comments/newest/:postId", commentRouter);
  app.get("/comments/details/:commentId", commentRouter);

  /************************************************************/
  app.listen(port, () => {
    console.log(` Application is listening on port ${port}`);

    app.use("{/*demo}", (req, res, next) => {
      res.status(404).json({ message: ` ${req.originalUrl} Not found` });
    });
  });
};

export default bootstrap;
