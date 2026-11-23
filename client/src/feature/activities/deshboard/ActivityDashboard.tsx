import Grid from "@mui/material/Grid"
import ActivityList from "./ActivityList";

function ActivityDashboard() {
          
    return (
        <Grid container spacing={3}>
            <Grid size={7}>
                <ActivityList 
                />
            </Grid>
            <Grid size={5}>
                Activity Filter placed here
            </Grid>
        </Grid>
    )
}

export default ActivityDashboard