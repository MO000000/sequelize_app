import { Router } from "express";
// import { getPosts } from "./post.service.js";
import {
  CreatePost,
  deletePost,
  getPostDetails,
  getPostCommentCount,
} from "./post.service.js";

const PostRouter = Router();

// PostRouter.get("/posts", getPosts);

PostRouter.post("/", CreatePost);
PostRouter.delete("/:postId", deletePost);
PostRouter.get("/details", getPostDetails);
PostRouter.get("/commentCount", getPostCommentCount);

export default PostRouter;
