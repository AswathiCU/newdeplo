import { AppBar, Box, Button, IconButton, Toolbar, Typography } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu';
import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div>
         <Box sx={{ flexGrow: 1 }}>
      <AppBar position="fixed">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 ,textAlign: 'left'}}>
            Blog App
          </Typography>
          <Button color="inherit">
            <Link to={'/b'} style={{color:'white'}}>Blog</Link>
          </Button>
          <Button color="inherit">
            <Link to={'/a'} style={{color:'white'}}>AddBlog</Link>
          </Button>
          <Button color="inherit">
            <Link to={'/'} style={{color:'white'}} onClick={()=>{
              localStorage.removeItem('logintoken');
            }}>Logout</Link>
          </Button>
        </Toolbar>
      </AppBar>
    </Box>
    </div>
  )
}

export default Navbar