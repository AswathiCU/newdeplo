const mongoose=require('mongoose');
const schema=mongoose.Schema({
    title:String,
    description:String,
    image:String
})

const BlogData=mongoose.model('blog',schema);
module.exports=BlogData;