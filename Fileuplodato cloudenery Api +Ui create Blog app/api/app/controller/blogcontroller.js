const BlogModel = require("../models/Blogmodel");
const cloudenary = require("../utils/cloudeneryconfig");

class Blogpostcontroller {
  async createpost(req, res) {
    try {
      const { title, content } = req.body;
      let ImageUrl = "";
      let publicId = "";
      if (req.file) {
        const result = await cloudenary.uploader.upload(req.file.path, {
          folder: "Blogpost",
        });
        ImageUrl = result.secure_url;
        publicId = publicId;
      }
      const data = await BlogModel.create({
        title,
        content,
        user: req.user.id,
        image: ImageUrl,
        public_id: publicId,
      });
      return res.status(200).json({
        success: true,
        data: data,
        message: "post create successfully",
      });
    } catch (error) {
      if (req.file) {
        await cloudenary.uploader.upload(req.file.path, {
          folder: "Blogpost",
        });
      }
    }
  }
  async getBlogpost(req, res) {
    try {
      const data = await BlogModel.find();
      return res.status(200).json({
        success: true,
        data: data,
        message: "data get successfully",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: true,
        message: "internal server error",
      });
    }
  }
  async getSingalepost(req, res) {
    try {
      const id = req.params.id;
      const data = await BlogModel.findById(id);
      if (!data) {
        return res.status(404).json({
          success: false,
          message: "Blogpost Not Found",
        });
      }
      return res.status(201).json({
        success: true,
        data: data,
        message: "data get successfully",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: true,
        message: "internel server error",
      });
    }
  }
  async updateBlog(req, res) {
    try {
      const userid = req.user.id;
      const id = req.params.id;
      const post = await BlogModel.findById(id);
      if (!post) {
        return res.status(404).json({
          success: false,
          message: "unathorize request",
        });
      }
      if (post.user.toString() !== userid) {
        return res.status(403).json({
          success: false,
          message: "you are not owner",
        });
      }
      const updatedata = {
        title: req.body.title || post.title,
        content: req.body.content || post.content,
      };

      if (req.file) {
        if (post.public_id) {
          await cloudenary.uploader.destroy(post.public_id);
        }
        const result = await cloudenary.uploader.upload(req.file.path, {
          folder: "Blogpost",
        });
        updatedata.image = result.secure_url;
        updatedata.public_id = result.public_id;
      }
      const data = await BlogModel.findByIdAndUpdate(id, updatedata, {
        new: true,
      });
      return res.status(200).json({
        success: true,
        data: data,
        message: "blogpost update successfully",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "Server Error",
      });
    }
  }
  async deletepost(req, res) {
    try {
      const userId = req.user.id;
      const postId = req.params.id;
      const postdata = await BlogModel.findById(postId);
      if (!postdata) {
        return res.status(404).json({
          success: false,
          message: "Not found",
        });
      }
      if (postdata.user.toString() !== userId) {
        return res.status(403).json({
          success: false,
          message: "Un authorize request you are not woner",
        });
      }
      if (postdata.image) {
        await cloudenary.uploader.destroy(postdata.public_id);
      }

      const data = await BlogModel.findByIdAndDelete(postId,);
      return res.status(200).json({
        success: true,
        message: "post delete successfully",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        messaage: "internal server error",
      });
    }
  }
}

module.exports = new Blogpostcontroller();
