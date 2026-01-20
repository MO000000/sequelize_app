import { PostModel } from "../../DB/models/post.model.js";
import { UserModel } from "../../DB/models/user.model.js";
import { CommentModel } from "../../DB/models/comments.model.js";

// export const getPosts = async (req, res, next) => {
//   const posts = await PostModel.findAll();
//   res.status(200).json({ message: "done posts" }, posts);
// };

export const CreatePost = async (req, res, next) => {
  try {
    const { title, content } = req.body;

    const post = new PostModel({
      title,
      content,
      userId: req.user.id,
    });

    await post.save();

    return res.status(201).json({
      message: "Post created successfully.",
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const deletePost = async (req, res, next) => {
  try {
    const { postId } = req.params;

    const post = await PostModel.findByPk(postId);

    if (!post) {
      return res.json({ message: "Post not found." });
    }

    if (post.userId !== req.user.id) {
      return res.json({
        message: "You are not authorized to delete this post.",
      });
    }

    await post.destroy();

    return res.json({ message: "Post deleted." });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const getPostDetails = async (req, res, next) => {
  try {
    const posts = await PostModel.findAll({
      attributes: ["id", "title"],
      include: [
        {
          model: UserModel,
          attributes: ["id", "name"],
        },
        {
          model: CommentModel,
          attributes: ["id", "content"],
        },
      ],
    });

    return res.json(posts);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const getPostCommentCount = async (req, res, next) => {
  try {
    const posts = await PostModel.findAll({
      attributes: [
        "id",
        "title",
        [Sequelize.fn("COUNT", Sequelize.col("Comments.id")), "commentCount"],
      ],
      include: [
        {
          model: CommentModel,
          attributes: [],
        },
      ],
      group: ["Post.id"],
    });

    return res.json(posts);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
