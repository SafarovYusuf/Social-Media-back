import express from "express";
import {
  registerUser,
  loginUser,
  getMe,
  updateProfile,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

/**
 * @openapi
 * /api/v1/auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Ro'yxatdan o'tish
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, password]
 *             properties:
 *               name: { type: string, example: "Husan Safarov" }
 *               email: { type: string, format: email, example: "husan@example.com" }
 *               password: { type: string, format: password, example: "password123" }
 *     responses:
 *       201:
 *         description: Foydalanuvchi yaratildi
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/User" }
 *       400:
 *         description: Xato so'rov
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Error" }
 */
router.post("/register", registerUser);

/**
 * @openapi
 * /api/v1/auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Tizimga kirish
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string, format: email, example: "husan@example.com" }
 *               password: { type: string, format: password, example: "password123" }
 *     responses:
 *       200:
 *         description: Muvaffaqiyatli kirish
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/User" }
 *       401:
 *         description: Email yoki parol noto'g'ri
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Error" }
 */
router.post("/login", loginUser);

/**
 * @openapi
 * /api/v1/auth/me:
 *   get:
 *     tags: [Auth]
 *     summary: Joriy foydalanuvchi ma'lumotlarini olish
 *     responses:
 *       200:
 *         description: Foydalanuvchi ma'lumotlari
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/User" }
 *       401:
 *         description: Avtorizatsiyadan o'tilmagan
 */
router.get("/me", protect, getMe);

/**
 * @openapi
 * /api/v1/auth/update:
 *   put:
 *     tags: [Auth]
 *     summary: Profilni yangilash (avatar bilan)
 *     requestBody:
 *       required: false
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *               email: { type: string, format: email }
 *               password: { type: string, format: password }
 *               avatar: { type: string, format: binary }
 *     responses:
 *       200:
 *         description: Profil yangilandi
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/User" }
 *       404:
 *         description: Foydalanuvchi topilmadi
 */
router.put("/update", protect, upload.single("avatar"), updateProfile);

export default router;
