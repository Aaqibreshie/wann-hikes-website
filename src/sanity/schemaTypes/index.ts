import { type SchemaTypeDefinition } from 'sanity'
import { upcomingTrek } from './upcomingTrek'
import { galleryGroup } from './galleryGroup'
import { trekDetailsType } from './trekDetails'
import { gearItem } from './gearItem'
import { booking } from './booking'
import { rental } from './rental'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [upcomingTrek, galleryGroup, trekDetailsType, gearItem, booking, rental],
}
