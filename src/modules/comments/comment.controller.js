import { Router } from "express";
// import { getComments } from "./comment.service.js";
import {
  createBulkComments,
  updateComment,
  findOrCreateComment,
  findCommentsByWord,
  getNewestComments,
  getCommentDetails,
} from "./comment.service.js";

const CommentRouter = Router();

// CommentRouter.get("/comments", getComments);

CommentRouter.post("/", createBulkComments);
CommentRouter.post("/findOrCreate", findOrCreateComment);
CommentRouter.patch("/:commentId", updateComment);
CommentRouter.get("/", findCommentsByWord);
CommentRouter.get("/newest/:postId", getNewestComments);
CommentRouter.get("/details/:commentId", getCommentDetails);

export default CommentRouter;
