import express from "express";
import { deleteComment } from "../controllers/commentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * @openapi
 * /api/v1/comments/{id}:
 *   delete:
 *     tags: [Comments]
 *     summary: Izohni o'chirish (faqat muallif)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Izoh muvaffaqiyatli o'chirildi
 *       403:
 *         description: Ruxsat yo'q
 *       404:
 *         description: Izoh topilmadi
 */
router.delete("/:id", protect, deleteComment);

export default router;
