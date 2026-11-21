import { Button, Card, CardActions, CardContent, CardMedia, Typography } from "@mui/material"
import { useActivities } from "../../../lib/hooks/useActivities";

type Props = {
    selectedActivity: Activity
    cancelActivity : ()=> void;
    openForm: (id: string) => void
}
function ActivityDetails({ selectedActivity, cancelActivity, openForm }: Props) {
    const {activities} = useActivities()
    const activity = activities?.find(x=>x.id === selectedActivity.id)
    if(!activity) return <Typography>Loading....</Typography>

    return (
        <Card sx={{ borderRadius: 3 }}>
            <CardMedia component='img'
                src={`/images/categoryImages/${activity.category.toLowerCase()}.jpg`}
                alt={`${activity.category} activity`} />
            <CardContent>
                <Typography variant="h5">{activity.title}</Typography>
                <Typography variant="subtitle2" sx={{ fontWeight: 'light' }}>{activity.date}</Typography>
                <Typography variant="body1">{activity.description}</Typography>
            </CardContent>
            <CardActions>
                <Button onClick={() => openForm(activity.id)} color="primary">Edit</Button>
                <Button onClick={cancelActivity} color='inherit'>Cancel</Button>
            </CardActions>
        </Card>
    )
}

export default ActivityDetails