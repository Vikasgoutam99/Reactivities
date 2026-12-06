import { Link } from "@mui/icons-material";
import { Paper, Typography, List, ListItem, Chip, ListItemAvatar, Avatar, ListItemText, Grid } from "@mui/material";

function ActivityDetailsSideBar() {
    const following = true;
    const isHost = true;
    const attendee = { id: 'bob' };
    return (
        <>
            <Paper
                sx={{
                    textAlign: 'center',
                    border: 'none',
                    backgroundColor: 'primary.main',
                    color: 'white',
                    p: 2,
                }}
            >
                <Typography variant="h6">
                    2 people going
                </Typography>
            </Paper>
            <Paper sx={{ padding: 2 }}>
                <Grid container sx={{ alignItems: 'center' }}>
                    <Grid size={8}>
                        <List sx={{ display: 'flex', flexDirection: 'column' }}>
                            <ListItem component= {Link} to={`/profiles/${attendee.id}`} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}    >
                                <ListItemAvatar>
                                    <Avatar
                                        alt={'attendee name'}
                                        src={'/assets/user.png'}
                                    />
                                </ListItemAvatar>
                                <ListItemText>
                                    <Typography variant="h6">Bob</Typography>
                                </ListItemText>
                            </ListItem>
                        </List>
                    </Grid>
                    <Grid size={4} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1 }}>
                        {isHost && (
                            <Chip
                                label="Host"
                                color="warning"
                                variant='filled'
                                sx={{borderRadius: 2}}
                            />
                        )}
                        {following && (
                            <Typography variant="body2" color="orange">
                                Following
                            </Typography>
                        )}
                    </Grid>
                </Grid>
            </Paper>
        </>
    );

}

export default ActivityDetailsSideBar