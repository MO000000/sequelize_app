import { CommentModel } from "../../DB/models/comments.model.js";
import { PostModel } from "../../DB/models/post.model.js";
import { UserModel } from "../../DB/models/user.model.js";

// export const getComments = async (req, res, next) => {
//   const comments = await CommentModel.findAll();
//   res.status(200).json({ message: "done comments" }, comments);
// };

export const createBulkComments = async (req, res, next) => {
  try {
    const comments = req.body; // array of comments

    await CommentModel.bulkCreate(comments);

    return res.status(201).json({
      message: "Comments created successfully.",
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const updateComment = async (req, res, next) => {
  try {
    const { commentId } = req.params;
    const { userId, content } = req.body;

    const comment = await CommentModel.findByPk(commentId);

    if (!comment) {
      return res.json({ message: "Comment not found." });
    }

    if (CommentModel.userId !== userId) {
      return res.json({
        message: "You are not authorized to update this comment.",
      });
    }

    comment.content = content;
    await comment.save();

    return res.json({ message: "Comment updated successfully." });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const findOrCreateComment = async (req, res, next) => {
  try {
    const { postId, userId, content } = req.body;

    const [comment] = await CommentModel.findOrCreate({
      where: { postId, userId, content },
    });

    return res.json(comment);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const findCommentsByWord = async (req, res, next) => {
  try {
    const { word } = req.query;

    const result = await CommentModel.findAndCountAll({
      where: {
        content: {
          [Sequelize.Op.like]: `%${word}%`,
        },
      },
    });

    return res.json({
      count: result.count,
      comments: result.rows,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const getNewestComments = async (req, res, next) => {
  try {
    const { postId } = req.params;

    const comments = await CommentModel.findAll({
      where: { postId },
      order: [["createdAt", "DESC"]],
      limit: 3,
    });

    return res.json(comments);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const getCommentDetails = async (req, res, next) => {
  try {
    const { id } = req.params;

    const comment = await CommentModel.findByPk(id, {
      include: [
        {
          model: UserModel,
          attributes: ["id", "name", "email"],
        },
        {
          model: PostModel,
          attributes: ["id", "title"],
        },
      ],
    });

    if (!comment) {
      return res.json({ message: "Comment not found." });
    }

    return res.json(comment);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
