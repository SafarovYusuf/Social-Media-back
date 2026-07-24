import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  let token;

  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith("Bearer")) {
    try {
      // "Bearer TOKEN" ni bo'lib, faqat tokenni olamiz
      token = authHeader.split(" ")[1];

      // Token haqiqiyligini va muddatini tekshiramiz
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Tokendagi ID orqali userni topamiz, parolsiz
      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        return res.status(401).json({ message: "Foydalanuvchi topilmadi" });
      }

      return next();
    } catch (error) {
      console.log(error);
      return res.status(401).json({ message: "Token yaroqsiz" });
    }
  }

  if (!token) {
    return res.status(401).json({ message: "Token topilmadi, ruxsat yo'q" });
  }
};
