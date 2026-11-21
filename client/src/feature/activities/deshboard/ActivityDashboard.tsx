import Grid from "@mui/material/Grid"
import ActivityList from "./ActivityList";
import ActivityDetails from "../details/ActivityDetails";
import ActivityForm from "../form/ActivityForm";

type Prop={
    activities: Activity[];
    selectActivity : (id : string) => void;
    cancelActivity : ()=> void;
    selectedActivity? : Activity;
    openForm: (id: string) => void
    closeForm: () => void
    editMode : boolean;
}



function ActivityDashboard({activities, selectActivity, cancelActivity, selectedActivity, 
     openForm, closeForm, editMode,}: Prop) {
    return (
        <Grid container spacing={3}>
            <Grid size={7}>
                <ActivityList 
                activities={activities}
                selectActivity = {selectActivity}
                />
            </Grid>
            <Grid size={5}>
                {selectedActivity && !editMode &&
                <ActivityDetails
                 selectedActivity={selectedActivity}
                 cancelActivity = {cancelActivity}
                 openForm={openForm}
                 />}
                 {editMode&&
                 <ActivityForm 
                 activity={selectedActivity}
                 closeForm={closeForm} 
                 />}
            </Grid>
        </Grid>
    )
}

export default ActivityDashboard