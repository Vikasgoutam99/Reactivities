import { observer } from "mobx-react-lite"
import useStore from "../../lib/hooks/useStores"
import { Box, Button, ButtonGroup, List, ListItemText, Paper, Typography } from "@mui/material"

const Counter = observer(function Counter() {

    const { counterStore } = useStore()

    return (
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Box sx={{ width: '60%' }}>
                <Typography variant="h4" gutterBottom>{counterStore.title}</Typography>
                <Typography variant="h6">{counterStore.count}</Typography>
                <ButtonGroup sx={{ mt: 3 }}>
                    <Button variant="contained" color="success" onClick={() => counterStore.increament()}>Increament</Button>
                    <Button variant="contained" color="primary" onClick={() => counterStore.increament(5)}>Increament by 5</Button>
                    <Button variant="contained" color="error" onClick={() => counterStore.decreament()}>decreament</Button>
                </ButtonGroup>
            </Box>
            <Paper sx={{ width: '40%', p: 4 }}>
                <Typography variant="h5">Counter event: ({counterStore.eventCount})</Typography>
                <List>
                    {counterStore.events.map((event, index) => (
                        <ListItemText key={index}>{event}</ListItemText>
                    ))}
                </List>
            </Paper>

        </Box>


    )
})

export default Counter