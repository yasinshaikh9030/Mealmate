import express from "express";
import { Router } from "express";
const router = Router();

// Import all routes
import {
  createPost,
  getallposts,
  getbyfoodname,
  deletePost,
} from "../controller/postcontroller.js";
import { uploadMealMedia } from "../controller/cloudinary.js";

//define routes
router.post("/create", createPost);
router.get("/getallposts", getallposts);
router.get("/getbyfoodname", getbyfoodname);
router.delete("/delete", deletePost);
router.post("/uploadimage", uploadMealMedia);

export default router;
