import {z} from 'zod'

const requiredString= (filedname: string) =>z.string({error: `${filedname} is required`})
                            .min(1, {error: `${filedname} is required`})

export const activitySchema = z.object({
    title: requiredString('Title'),
    description: requiredString('Description'),
    category: requiredString('Category'),
     date: z.coerce.date({error: 'Date is required'}),
    location: z.object({
        venue: requiredString('Venue'),
        city: z.string().optional(),
        latitude: z.coerce.number(),
        longitude: z.coerce.number()
    })
})

export type ActivitySchema = z.input<typeof activitySchema>;