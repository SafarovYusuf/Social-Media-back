import express from "express";
import {
  createPost,
  deletePost,
  getPostById,
  getPosts,
  updatePost,
} from "../controllers/postController.js";
import { getComments, addComment } from "../controllers/commentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * @openapi
 * /api/v1/posts:
 *   get:
 *     tags: [Posts]
 *     summary: Barcha postlarni olish (pagination bilan)
 *     security: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 10 }
 *     responses:
 *       200:
 *         description: Postlar ro'yxati
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: "#/components/schemas/Post" }
 */
router.get("/", getPosts);

/**
 * @openapi
 * /api/v1/posts/{id}:
 *   get:
 *     tags: [Posts]
 *     summary: Bitta postni id orqali olish
 *     security: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Post ma'lumoti
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Post" }
 *       404:
 *         description: Post topilmadi
 */
router.get("/:id", getPostById);

/**
 * @openapi
 * /api/v1/posts:
 *   post:
 *     tags: [Posts]
 *     summary: Yangi post yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, content]
 *             properties:
 *               title: { type: string }
 *               content: { type: string }
 *               coverImage: { type: string }
 *               tags:
 *                 type: array
 *                 items: { type: string }
 *     responses:
 *       201:
 *         description: Post yaratildi
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Post" }
 *       400:
 *         description: Malumotlar to'liq emas
 */
router.post("/", protect, createPost);

/**
 * @openapi
 * /api/v1/posts/{id}:
 *   put:
 *     tags: [Posts]
 *     summary: Postni yangilash (faqat muallif)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title: { type: string }
 *               content: { type: string }
 *               coverImage: { type: string }
 *               tags:
 *                 type: array
 *                 items: { type: string }
 *     responses:
 *       200:
 *         description: Post yangilandi
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Post" }
 *       403:
 *         description: Ruxsat yo'q
 *       404:
 *         description: Post topilmadi
 */
router.put("/:id", protect, updatePost);

/**
 * @openapi
 * /api/v1/posts/{id}:
 *   delete:
 *     tags: [Posts]
 *     summary: Postni o'chirish (faqat muallif)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Muvaffaqiyatli o'chirildi
 *       403:
 *         description: Ruxsat yo'q
 *       404:
 *         description: Post topilmadi
 */
router.delete("/:id", protect, deletePost);

/**
 * @openapi
 * /api/v1/posts/{postId}/comments:
 *   get:
 *     tags: [Comments]
 *     summary: Postga tegishli izohlarni olish
 *     security: []
 *     parameters:
 *       - in: path
 *         name: postId
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Izohlar ro'yxati
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: "#/components/schemas/Comment" }
 */
router.get("/:postId/comments", getComments);

/**
 * @openapi
 * /api/v1/posts/{postId}/comments:
 *   post:
 *     tags: [Comments]
 *     summary: Postga izoh qoldirish
 *     parameters:
 *       - in: path
 *         name: postId
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [content]
 *             properties:
 *               content: { type: string }
 *     responses:
 *       201:
 *         description: Izoh qo'shildi
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Comment" }
 *       400:
 *         description: Izoh matni kiritilmagan
 *       404:
 *         description: Post topilmadi
 */
router.post("/:postId/comments", protect, addComment);

export default router;
