import meal from "../modules/postmodel.js";

export const createPost = async (req, res) => {
  try {
    const {
      foodName,
      quantity,
      //  location,
      expiryTime,
      photoUrl,
      contactInfo,
      postedBy,
    } = req.body;

    const newmeal = new meal({
      foodName,
      quantity,
      // location,
      expiryTime,
      photoUrl,
      contactInfo,
      postedBy,
    });

    await newmeal.save();
    res.status(201).json({
      message: "Post created successfully",
      success: true,
      post: newmeal,
    });
  } catch (error) {
    console.error("Error creating post:", error);
    console.log("erro aahe bhava");
    res.status(500).json({
      message: "Internal server error!",
      success: false,
    });
  }
};

//fetch all posts
export const getallposts = async (req, res) => {
  try {
    const posts = await meal.find();
    res.status(200).json({
      message: "Posts fetched successfully",
      success: true,
      posts,
    });
  } catch (error) {
    console.error("Error fetching posts:", error);
    res.status(500).json({
      message: "Internal server error!",
      success: false,
    });
  }
};

//get by foodname
export const getbyfoodname = async (req, res) => {
  try {
    const { foodName } = req.body;
    //if we sending the data then .body is used, if we are not sending data then .query is used
    //if we use the .query then send Query parameter ?foodName=xyz

    const meals = await meal.find({
      foodName: { $regex: foodName, $options: "i" },
    });
    if (!foodName) {
      return res.status(400).json({ message: "Food name is required" });
    }

    res.status(200).json(meals);
  } catch (error) {
    res.status(500).json({ error: error.message, TYPE: typeof foodName });
  }
};

//delete post
export const deletePost = async (req, res) => {
  try {
    const { foodName } = req.body;
    const post = await meal.deleteOne({ foodName });
    if (!post) {
      return res.status(404).json({ message: "food not found" });
    }
    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("Error deleting post:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
