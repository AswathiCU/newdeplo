import React, { useState } from 'react'
import { Box, Button, TextField, Typography } from '@mui/material'
import { Link, useNavigate } from 'react-router-dom';
import './Login.css'
import axios from 'axios'

const Login = () => {
    const [user,setUser]=useState();
    const navigate = useNavigate()

    const inputHandler=(e)=>{
        setUser({...user,[e.target.name]:e.target.value})
        console.log(user);
        
    }

    const addHandler=()=>{
        console.log(user);
        axios.post('/api/user/login',user).then((res)=>{
           // console.log(res);
           alert(res.data.message);//message field contain login successfull
           if(res.data.token){
              localStorage.setItem('logintoken',res.data.token);
               navigate('/b');
           }
           
        }).catch((error)=>{
         // console.log(error);
          alert(error.message);
        })
        
    };
  return (
    <div className='log'>
       <Box>
        <Typography variant='h5'>Blog App Login</Typography>
        <br />
        <div>
        <TextField fullWidth label="Username" name="username" onChange={inputHandler}></TextField>
        </div><br />
        <div>
        <TextField fullWidth label="Password" name="password" type='password' onChange={inputHandler}></TextField>
        </div><br />
        <Button fullWidth variant='contained' onClick={addHandler}>Login</Button>
       </Box>
       <br /><br />
       <Typography>
           New users <Link to={'/s'}>click here!!!</Link>
       </Typography>
    </div>
  );
};

export default Login