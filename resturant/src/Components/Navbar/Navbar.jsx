import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  MenuItem,
  MenuList,
  Menu,
} from "@mui/material";
import { useState } from "react";
import {useNavigate} from "react-router-dom"
// import MenuIcon from "@mui/icons-material/Menu";

function Navbar(){
    const navigate = useNavigate();
    return(
        <>
        <AppBar position="stikcy">
           <Toolbar sx={{
            display:"flex",
            flexDirection:"row",
            gap:5,
            backgroundColor:"#bababa",
            justifyContent:"space-between",
            height:100,
            alignItems:"center",
           }}>
            {/* <IconButton>
                <MenuIcon/>
            </IconButton> */}
            <Box>
                <img
                src="../../../src/assets/sdk.png"
                alt={"logo"}
                loading="lazy"
                width={100}
                height={100}
                />
            </Box>

            <Box>
                <MenuList sx={{
            display:"flex",
            flexDirection:"row",
            gap:5,
            justifyContent:"center",
           }}>
                    
                    <MenuItem>About</MenuItem>
                    <MenuItem>Services</MenuItem>
                    <MenuItem>Derpartments</MenuItem>
                    <MenuItem>Company</MenuItem>
                    <MenuItem  onClick={()=>navigate('/contact')}>Contact Us</MenuItem>
                </MenuList>
            </Box>

           
           </Toolbar> 
        </AppBar>
        </>
    ); 
        
    
}

export default Navbar;