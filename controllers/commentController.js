import Comment from "../models/Comment.js";
import Post from "../models/Post.js";

// GET /api/posts/:postId/comments — shu postning barcha izohlari
export const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate("author", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/posts/:postId/comments — izoh qoldirish
export const addComment = async (req, res) => {
  try {
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ message: "Izoh matni kiritilishi shart" });
    }

    const post = await Post.findById(req.params.postId);
    if (!post) {
      return res.status(404).json({ message: "Post topilmadi" });
    }

    const comment = await Comment.create({
      content,
      author: req.user._id,
      post: req.params.postId,
    });

    const populatedComment = await comment.populate("author", "name email");

    res.status(201).json(populatedComment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/comments/:id — izohni o'chirish (faqat muallif)
export const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: "Izoh topilmadi" });
    }

    if (comment.author.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "Bu izohni o'chirishga ruxsatingiz yo'q" });
    }

    await comment.deleteOne();

    res.status(200).json({ message: "Izoh muvaffaqiyatli o'chirildi" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
