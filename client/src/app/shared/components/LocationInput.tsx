import { useMemo, useState } from 'react';
import { type FieldValues, useController, type UseControllerProps } from "react-hook-form"
import type { LocationIQSuggestion } from '../../../lib/types';
import { Box, TextField, Typography, List, ListItemButton, debounce } from '@mui/material';
import axios from 'axios';
import { useEffect } from "react";

type Props<T extends FieldValues> = {
    label: string
} & UseControllerProps<T>

export default function DateTimeInput<T extends FieldValues>(props: Props<T>) {
    const {fieldState, field} = useController({...props});
    const [loading, setLoading] = useState(false);
    const [suggestions, setSuggestions] = useState<LocationIQSuggestion[]>([]);
    const [inputValue, setInputValue] = useState(field.value || '');

    useEffect(() => {
        if (field.value && typeof field.value === 'object') {
            setInputValue(field.value.venue || '');
        } else {
            setInputValue(field.value || '');
        }
    }, [field.value]);

    const locationUrl = 'https://api.locationiq.com/v1/autocomplete?key=pk.c656fd261fe60474dffa309fc544c256&q='
    const fetchSuggestions = useMemo(
        () => debounce(async (query: string) => {
            if (!query || query.length < 3) {
                setSuggestions([]);
                return;
            }

            setLoading(true);

            try {
                const res = await axios.get<LocationIQSuggestion[]>(`${locationUrl}q=${query}`);
                setSuggestions(res.data);
            } catch (e) {
                console.error('Error fetching suggestions:', e);
            } finally {
                setLoading(false);
            }
        }, 500),
        [locationUrl]
    );

    const handleChange = async (value: string) => {
        field.onChange(value);
        await fetchSuggestions(value);
    }

    const handleSelect = (location: LocationIQSuggestion) => {
        const city = location.address?.city || location.address?.road || location.address?.town;
        const venue = location.display_name;
        const latitude = location.lat;
        const longitude = location.lon;
        
        setInputValue(venue);
        field.onChange({ city, venue, latitude, longitude });
        setSuggestions([]);
    }

    return(
        <Box>
            <TextField
                {...props}
                {...field}
                
                 value={inputValue}
                 onChange={(e)=>handleChange(e.target.value)}
                fullWidth
                variant="outlined"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
            />
            {loading && <Typography>Loading...</Typography>}
            {suggestions.length > 0 && (
                <List sx={{border: 1}}>
                    {suggestions.map(suggestion => (
                        <ListItemButton
                            divider
                            key={suggestion.place_id}
                            onClick={() => {handleSelect(suggestion)}}
                        >
                            {suggestion.display_name}
                        </ListItemButton>
                    ))}
                </List>
            )}
        </Box>
    )}