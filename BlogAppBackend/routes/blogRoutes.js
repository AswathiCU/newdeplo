const express = require('express');
const router = express.Router();
router.use(express.json());
router.use(express.urlencoded({ extended: true }));
const jwt=require('jsonwebtoken');
const blogModel=require("../model/blogModel");

router.use(express.json());
function verifytoken(req,res,next){
    let token=req.headers.token;
    try {
        if(!token) throw 'Unauthorized Access';
        else{
            const payload=jwt.verify(token,'blogapp');
            if(!payload) throw 'Unauthorized Access'
            next();
        }
    } catch (error) {
        console.log(error);
        
    }
}

router.get('/',verifytoken,async(req,res)=>{
    try {
        const data=await blogModel.find();
        res.status(200).send(data);
    } catch (error) {
       res.status(404).send('No data found'); 
    }
})

router.post('/addblog',verifytoken,async(req,res)=>{
    try {
        var item=req.body;
        const saveData=new blogModel(item);
        await saveData.save();
        res.status(200).send('Blog data added');
    } catch (error) {
         res.status(404).send('Error in data addition');
    }
})

router.put('/edit/:id',verifytoken,async(req,res)=>{
    try {
        await blogModel.findByIdAndUpdate(req.params.id,req.body);
        res.status(200).send('Updated successfully');
    } catch (error) {
       res.status(404).send('Data not updated'); 
    }
})

// Delete blog by ID
router.delete('/delete/:id',verifytoken, async (req, res) => {
    try {
        await blogModel.findByIdAndDelete(req.params.id);
        res.status(200).send('Blog deleted successfully');
    } catch (error) {
        res.status(404).send('Error deleting blog');
    }
});

module.exports=router