const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const BlogSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  image: {
    type: String,
  },
  public_id:{
    type:String
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Authproj",   
    required: true,
  },
});

const  Blogpostschema = mongoose.model("Blogpractice",BlogSchema)
module.exports = Blogpostschema