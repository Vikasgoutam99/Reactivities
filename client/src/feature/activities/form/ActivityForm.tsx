import { Paper, Typography, Box, TextField, Button } from "@mui/material"
import { type FormEvent } from "react"
import { useActivities } from "../../../lib/hooks/useActivities"
import { useNavigate, useParams } from "react-router";

function ActivityForm() {
 
    const navigate = useNavigate();
    const{id} = useParams();
    const{updateActivity, CreateActivity, activity, isLoadingActivity} = useActivities(id)

    const handleSubmit = async (event : FormEvent<HTMLFormElement>)=>{
        event.preventDefault();

        const formData = new FormData(event.currentTarget)
        const data: {[key: string]: FormDataEntryValue} = {}
        formData.forEach((value, key) =>{
            data[key] = value;
        }) 

        if(activity) {
            data.id= activity.id
            await updateActivity.mutateAsync(data as unknown as Activity)
            navigate(`/activities/${activity.id}`)
        }
        else{
            CreateActivity.mutate(data as unknown as Activity, {
                onSuccess: (id) => {
                    navigate(`/activities/${id}`)
        }});
        }
        
    }

    if (isLoadingActivity) return <Typography>Loading activity...</Typography>;

  return (
    <Paper sx={{ borderRadius: 3, padding: 3 }}>
            <Typography variant="h5" gutterBottom color="primary">
                {activity ? 'Edit Activity' : 'Create Activity'}
            </Typography>
            <Box component='form' onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <TextField name='title' label='Title' defaultValue={activity?.title || ''} />
                <TextField name='description' label='Description' defaultValue={activity?.category || ''} multiline rows={3} />
                <TextField name='category' defaultValue={activity?.category || ''} label='Category' />
                <TextField name='date' defaultValue={activity?.date ? 
                    new Date(activity.date).toISOString().split('T')[0]
                    : new Date().toISOString().split('T')[0]}
                     label='Date' type="date" />
                <TextField name='city' defaultValue={activity?.city || ''} label='City' />
                <TextField name='venue' defaultValue={activity?.venue || ''} label='Venue' />
                <Box sx={{ display:'flex', justifyContent:'end', gap:3}}>
                    <Button onClick={()=>{}} color='inherit'>Cancel</Button>
                    <Button 
                        type="submit" 
                        color='success' 
                        variant="contained"
                        disabled={updateActivity.isPending || CreateActivity.isPending}>
                        Submit
                    </Button>
                </Box>
            </Box>
        </Paper>
  )
}

export default ActivityForm