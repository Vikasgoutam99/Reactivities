import { Box, AppBar, Toolbar, Typography, Container, MenuItem, MenuList } from "@mui/material"
//import MenuIcon from "@mui/icons-material/Menu"
import { Group } from "@mui/icons-material"
import { NavLink } from "react-router"
import MenuItemLink from "../shared/components/MenuItemLink"


function NavBar() {
    return (
        <Box sx={{ flexGrow: 1 }}>
            <AppBar position="static" sx={{
                backgroundImage: 'linear-gradient(135deg, #182a73 0%, #218aae 69%, #20a7ac 89%)'
            }}>
                <Container maxWidth='xl'>
                    <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <MenuList>
                            <MenuItem component={NavLink} to='/' sx={{ display: 'flex', gap: 2 }}>
                                <Group fontSize="large" />
                                <Typography variant="h4" sx={{ fontWeight: 'bold' }}>Reactivity</Typography>
                            </MenuItem>
                        </MenuList>
                        <Box>
                            <MenuList sx={{ display: 'flex', flexDirection: 'row', gap: 1 }}>                         
                                <MenuItemLink to='/activities' > Activities</MenuItemLink>
                                <MenuItemLink to='/createActivity'>Create Activity</MenuItemLink>
                            </MenuList> 
                        </Box>
                        <MenuList>
                            <MenuItem>Placeholder for user menu</MenuItem>
                        </MenuList>
                    </Toolbar>
                </Container>
            </AppBar>
        </Box>
    )
}

export default NavBar