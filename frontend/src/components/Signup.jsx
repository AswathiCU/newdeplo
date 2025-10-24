import { Box, Button, TextField, Typography } from '@mui/material';
import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import './Signup.css'

const Signup = () => {
    const [user,setUser]=useState();
    const inputHandler=(e)=>{
        setUser({...user,[e.target.name]:e.target.value})
        console.log(user);
        
    }
     const addHandler=()=>{
        console.log(user);
        
    }
  return (
    <div className='sign'>
        <Box>
        <Typography variant='h5'>Blog App Signup</Typography>
        <br />
        <div>
        <TextField fullWidth label="Username" name="username" onChange={inputHandler}></TextField>
        </div><br />
        <div>
        <TextField fullWidth label="Password" name="password" type='password' onChange={inputHandler}></TextField>
        </div><br />
        
        <Button fullWidth variant='contained' onClick={addHandler}>Signup</Button>
       </Box>
       <br /><br />
       <Typography>
         Already have an account<Link to={'/'}> Login</Link>
       </Typography>
    </div>
  )
}

export default Signup