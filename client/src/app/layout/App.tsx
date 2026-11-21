import { useState } from 'react'
import { Box, Container, CssBaseline, Typography } from '@mui/material'
import NavBar from './NavBar'
import ActivityDashboard from '../../feature/activities/deshboard/ActivityDashboard'
import { useActivities } from '../../lib/hooks/useActivities'
//import { Activity } from 'react'

function App() {

  const [selectedActivity, setSelectedActivity] = useState<Activity | undefined>(undefined)
  const [editMode, setEditMode] = useState(false)
  const{activities, isPending} = useActivities()

  const handleSelectedActivity = (id: string) => {
    setSelectedActivity(activities!.find(x => x.id === id))
  }

  const handleCancelSelectActivity = () => {
    setSelectedActivity(undefined)
  }
  const handleOpenForm = (id?: string) => {
    if (id) handleSelectedActivity(id);
    else handleCancelSelectActivity();
    setEditMode(true)

  }
  const closeOpenForm = () => {
    setEditMode(false)
  }

  return (
    <Box sx={{ bgcolor: "#eeeeee", minHeight:"100vh" }}>
      <CssBaseline />
      <NavBar openForm={handleOpenForm} />
      <Container maxWidth='xl' sx={{ mt: 3 }}>
        {!activities || isPending ? (
          <Typography>Loading...</Typography>
        ) :
          <ActivityDashboard
            activities={activities}
            selectActivity={handleSelectedActivity}
            cancelActivity={handleCancelSelectActivity}
            selectedActivity={selectedActivity}
            editMode={editMode}
            openForm={handleOpenForm}
            closeForm={closeOpenForm}
          />}
      </Container>
    </Box>


  )
}

export default App
