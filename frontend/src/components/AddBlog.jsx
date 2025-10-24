import { Box, Button, TextField, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import './AddBlog.css'
import axios from 'axios'
import axiosInstance from '../../axiosinterceptor'

const AddBlog = () => {

  const [post,setPost]= useState({
    title:"",
    description:"",
    image:"",
  });

  const navigate=useNavigate();
  const location=useLocation();
  useEffect(()=>{
    if (location.state!=null) {
      setPost({...post,title:location.state.val.title,
        description:location.state.val.description,
        image:location.state.val.image
      })
    } else {
      setPost({...post,title:'',
        description:'',
        image:''
      })
    }
  },[])

  const inputHandler=(e)=>{
    setPost({...post,[e.target.name]:e.target.value});
  };

  const addData=()=>{

    if (location.state!=null) {
      axiosInstance.put('http://localhost:3000/blog/edit/'+location.state.val._id,post).then((res)=>{
    //console.log(res);
    alert(res.data);
    navigate('/b');
   }).catch((error)=>{
    //console.log(error);
    alert(error.message);
   })
  
    } else {
      axiosInstance.post('http://localhost:3000/blog/addblog',post).then((res)=>{
    //console.log(res);
    alert(res.data);
    navigate('/b');
   }).catch((error)=>{
    //console.log(error);
    alert(error.message);
   })
  
    }

   // console.log(post);
   // navigate('/b');
   //axios.post('http://localhost:3000/blog/addblog',post).then((res)=>{
    //console.log(res);
   // alert(res.data);
   // navigate('/b');
   //}).catch((error)=>{
    //console.log(error);
   // alert(error.message);
   //})
  };

    //const [user,setUser]=useState();
    //const navigate = useNavigate()

    //const inputHandler=(e)=>{
     //   setUser({...user,[e.target.name]:e.target.value})
     //   console.log(user);
        
    //}


   // const addHandler=()=>{
    //    console.log(user);
    //    navigate('/b')
        
   // }
  return (
    <div className='blog'>
        <Box>
        <Typography variant='h5'>Add Blog Here</Typography>
        <br />
        <div>
        <TextField fullWidth label="Blog Name" name="title" value={post.title} onChange={inputHandler} ></TextField>
        </div><br />
        <div>
        <TextField fullWidth multiline rows={6} label="Blog Description" name="description" value={post.description} onChange={inputHandler} ></TextField>
        </div><br />
        <div>
        <TextField fullWidth  label="Image Url" name="image" value={post.image} onChange={inputHandler} ></TextField>
        </div><br />
        <Button fullWidth variant='contained' onClick={addData}>Submit</Button>
       </Box>
    </div>
  )
}

export default AddBlog