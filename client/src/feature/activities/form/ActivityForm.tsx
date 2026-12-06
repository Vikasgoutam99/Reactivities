import { Paper, Typography, Box, Button } from "@mui/material"
import { useActivities } from "../../../lib/hooks/useActivities"
import { useNavigate, useParams } from "react-router";
import { useForm} from "react-hook-form";
import { useEffect } from "react";
import { activitySchema, type ActivitySchema } from "../../../lib/schemas/activitySchema";
import {zodResolver} from '@hookform/resolvers/zod'
import TextInput from "../../../app/shared/components/TextInput";
import { categoryOptions } from "./categoryOptions";
import SelectInput from "../../../app/shared/components/SelectInput";
import DateTimeInput from "../../../app/shared/components/DateTimeInput";
import LocationInput from "../../../app/shared/components/LocationInput";
import type { Activity } from "../../../lib/types";
import { toast } from "react-toastify";

function ActivityForm() {
 
    const{ handleSubmit, reset, control} = useForm<ActivitySchema>({
        mode: 'onTouched',
        resolver: zodResolver(activitySchema)
    })
    const{id} = useParams();
    const{updateActivity, CreateActivity, activity, isLoadingActivity} = useActivities(id)
    const navigate = useNavigate();

    const onSubmit = (data: ActivitySchema)=>{
        const{location, ...rest} = data;
        const flatteneddata = {...rest, ...location}
        const onError = (error: unknown) => {
            toast.error(Array.isArray(error) ? error.join(', ') : 'Failed to save activity');
        }

        if(activity){
            updateActivity.mutate({...activity, ...flatteneddata} as Activity,{
                onSuccess: () => navigate(`/activities/${activity.id}`),
                onError
            })
        }
        else{
            CreateActivity.mutate(flatteneddata as Activity,{
                onSuccess: (id) => navigate(`/activities/${id}`),
                onError
            })
        }
    }

    useEffect(()=>{
        if(activity) reset(
            {...activity,
                location: {
                    city: activity.city,
                    venue: activity.venue,
                    latitude: activity.latitude,
                    longitude: activity.longitude 
                }
            });
    }, [activity, reset])

    if (isLoadingActivity) return <Typography>Loading activity...</Typography>;

  return (
    <Paper sx={{ borderRadius: 3, padding: 3 }}>
            <Typography variant="h5" gutterBottom color="primary">
                {activity ? 'Edit Activity' : 'Create Activity'}
            </Typography>
            <Box component='form' onSubmit={handleSubmit(onSubmit)} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <TextInput label='Title' control={control} name='title'/>
                <TextInput label='Description' control={control} name='description'/>
                 <Box sx={{ display: 'flex', gap: 3 }}>
                    <SelectInput
                        items={categoryOptions}
                        label='Category'
                        control={control}
                        name='category'
                    />
                    <DateTimeInput label='Date' control={control} name='date' />
                </Box>
                <LocationInput label='Enter Location Input' control={control} name='location'/>

                <Box sx={{ display:'flex', justifyContent:'end', gap:3}}>
                    <Button onClick={()=>{navigate(-1)}} color='inherit'>Cancel</Button>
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
