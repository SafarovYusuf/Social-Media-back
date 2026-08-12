import Post from "../models/Post.js";

export const createPost = async (req, res) => {
  try {
    const { title, content, coverImage, tags } = req.body;

    // 1. Agar title yoki content bo'sh bo'lsa, 400 status bilan xato qaytaring
    if (!title || !content) {
      return res.status(400).json({ message: "Malumotlarni to'liq kiriting" });
    }

    // 2. Post yarating - "author" qayerdan olinishi kerak?
    const post = await Post.create({
      title,
      content,
      coverImage,
      tags,
      author: req.user._id,
    });

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -----------------------------------------------------------------------------

export const getPosts = async (req, res) => {
  // yangi funksiyani shu yerga yozasiz
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const posts = await Post.find()
      .populate("author", "name email avatar")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ----------------- getById ---------------
export const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate("author", "name");

    if (!post) {
      return res.status(404).json({ message: " Id orqali xatolik bor" });
    }

    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ------------------ Update ------------------------------------------
export const updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post topilmadi" });
    }

    //. Muallif tekshiruvi
    if (post.author.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "Bu postni tahrirlashga ruxsatingiz yo'q" });
    }

    const { title, content, coverImage, tags } = req.body;
    if (title) {
      post.title = title;
    }
    if (content) {
      post.content = content;
    }
    if (coverImage) {
      post.coverImage = coverImage;
    }
    if (tags) {
      post.tags = tags;
    }

    await post.save();

    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ------------------------------ deletePost ---------------------------------

export const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {                    // post topilmasa
      return res.status(404).json({ message: "Post topilmadi" });
    }

    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Bu postni o'chirishga ruxsatingiz yo'q" });
    }

    // postni bazadan butunlay o'chirish uchun qaysi metod ishlatiladi?
    await post.deleteOne();

    res.status(200).json({ message: "Muvaffaqiyatli o'chirildi" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// backend/controllers/postController.js ga qo'shing:

export const toggleLike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Post topilmadi" });
    }

    // Like qilish logikasi (keyinroq Like modeli qo'shish mumkin)
    // Hozircha postda likes array saqlaymiz
    
    res.status(200).json({ message: "Like muvaffaqiyatli" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};