import { Box, AppBar, Toolbar, Typography, Container, MenuItem, MenuList, LinearProgress } from "@mui/material"
//import MenuIcon from "@mui/icons-material/Menu"
import { Group } from "@mui/icons-material"
import { NavLink } from "react-router"
import MenuItemLink from "../shared/components/MenuItemLink"
import { Observer } from "mobx-react-lite"
import useStore from "../../lib/hooks/useStores"
import { useAccount } from "../../lib/hooks/useAccount"
import UserMenu from "./UserMenu"


function NavBar() {
    const{uiStore} = useStore()
    const {currentUser} = useAccount();
    return (
        <Box sx={{ flexGrow: 1 }}>
            <AppBar position="static" sx={{
                backgroundImage: 'linear-gradient(135deg, #182a73 0%, #218aae 69%, #20a7ac 89%)', position: 'relative'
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
                                <MenuItemLink to='/counter'>Counter</MenuItemLink>
                                <MenuItemLink to='/errors'>Errors</MenuItemLink>
                            </MenuList> 
                        </Box>
                        <MenuList>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            {currentUser ? (
                                <UserMenu />
                            ) : (
                                 <>
                                    <MenuItemLink to='/login'>Login</MenuItemLink>
                                    <MenuItemLink to='/register'>Register</MenuItemLink>
                                </>
                            )}
                        </Box>
                        </MenuList>
                        
                    </Toolbar>
                </Container>
                <Observer>
                    {() =>
                        uiStore.isLoading ? (
                            <LinearProgress
                                color="secondary"
                                sx={{
                                    position: 'absolute',
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    height: 4, // Adjust height if needed
                                }}
                            />
                        ) : null
                    }
                </Observer>
            </AppBar>
        </Box>
    )
}

export default NavBar