import { useEffect, useState } from 'react'
import { Box, Container, CssBaseline } from '@mui/material'
import axios from 'axios'
import NavBar from './NavBar'
import ActivityDashboard from '../../feature/activities/deshboard/ActivityDashboard'
//import { Activity } from 'react'

function App() {

  const [activities, setActivities] = useState<Activity[]>([])
  const[selectedActivity, setSelectedActivity] = useState<Activity | undefined>(undefined)
  const[editMode, setEditMode] = useState(false)


  useEffect(() => {
    axios.get<Activity[]>("https://localhost:7067/api/activities")
      .then(response => setActivities(response.data))
  }, [])

  const handleSelectedActivity = (id : string)=>{
    setSelectedActivity(activities.find(x => x.id ===id)) 
  }

  const handleCancelSelectActivity = ()=>{
    setSelectedActivity(undefined)
  }
  const handleOpenForm = (id?: string) =>{
    if(id) handleSelectedActivity(id);
    else handleCancelSelectActivity();
    setEditMode(true)

  }
  const closeOpenForm = () =>{
    setEditMode(false)
  }

  const handleSubmit = (activity : Activity) =>{
    if(activity.id){
      setActivities(activities.map(x=> x.id === activity.id ? activity : x))
    }
    
    else{
        const newActivity = {...activity, id: activities.length.toString()}
        setActivities([...activities, newActivity])
        setSelectedActivity(newActivity)
        setEditMode(false)
    }    
  }

  function handleDelete(id: string): void {
    setActivities(activities.filter(activity => activity.id !== id))
  }

  return (
    <Box sx={{bgcolor:"#eeeeee"}}>
      <CssBaseline />
      <NavBar openForm={handleOpenForm}/>
      <Container maxWidth='xl' sx={{mt:3}}>
       <ActivityDashboard 
        activities={activities}
        selectActivity = {handleSelectedActivity}
        cancelActivity = {handleCancelSelectActivity}
        selectedActivity = {selectedActivity}
        editMode={editMode}
        openForm={handleOpenForm}
        closeForm={closeOpenForm}
        submitForm={handleSubmit}
        deleteActivity = {handleDelete}
        
        
       />
      </Container>
    </Box>


  )
}

export default App
