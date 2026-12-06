import { type DateArg, format } from "date-fns"
import {z} from "zod"

export default function formatDate(date: DateArg<Date>) {
  return format(date, 'dd MMM yyyy h:mm a')
}
export const requiredString= (filedname: string) =>z.string({error: `${filedname} is required`})
.min(1, {error: `${filedname} is required`})