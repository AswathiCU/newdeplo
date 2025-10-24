import { Button, Card, CardActions, CardContent, CardMedia, Grid, Typography } from '@mui/material'
import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../axiosinterceptor';
 import './Blog.css'

const Blog = () => {

  const [data,setData]=useState([]);
  const navigate=useNavigate();
  useEffect(()=>{
    axiosInstance.get('/blog').then((res)=>{
      //console.log(res.data)
      setData(res.data);
    }).catch((error)=>{
      console.log(error);
      
    })
  },[])

  function update_data(val) {
    navigate('/a',{state:{val}});
  }

  //delete data
  function delete_data(id) {
  axiosInstance.delete('/api/delete' + id)
    .then((res) => {
      alert(res.data);
      // refresh blog list after deletion
      setData(data.filter((blog) => blog._id !== id));
    })
    .catch((error) => {
      console.log(error);
      alert("Error deleting blog");
    });
}

  return (
  <div style={{padding:24}} className='blogg'>
    <Grid container spacing={5}>
        {data.map((row)=>(
        <Grid item xs={12} sm={6} md={4}>
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
         sx={{ height: 180 }}
         image={row.image}
          title="green iguana" />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
              {row.title}
          </Typography>
         <Typography variant="body2" sx={{ color: 'text.inherit' }}>
           {row.description}
          </Typography>
        </CardContent>
       <CardActions>
          <Button size="small" variant='contained' onClick={()=>{
            update_data(row)
          }}>Update</Button>
          <Button size="small" variant='contained' onClick={() => delete_data(row._id)}>Delete</Button>
        </CardActions>
      </Card>
        
         </Grid> 
        ))}
     </Grid>

    </div>
  )
}

export default Blog