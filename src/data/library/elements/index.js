import { layoutDefs } from './layout.js'
import { typographyDefs } from './typography.js'
import { buttonsDefs } from './buttons.js'
import { cardsDef } from './cards.js'
import { alertsDef } from './alerts.js'
import { formsDef } from './forms.js'
import { navigationDef } from './navigation.js'
import { mediaDef, imageElementDef } from './media.js'
import { dataDisplayDef } from './data-display.js'
import { overlaysDef } from './overlays.js'
import { microInteractionsDef } from './micro-interactions.js'

export const elementDefsByCategory = {
  layout: layoutDefs,
  typography: typographyDefs,
  buttons: buttonsDefs,
  cards: [cardsDef],
  alerts: [alertsDef],
  forms: [formsDef],
  navigation: [navigationDef],
  media: [imageElementDef, mediaDef],
  'data-display': [dataDisplayDef],
  overlays: [overlaysDef],
  'micro-interactions': [microInteractionsDef],
}

export const elementCategories = Object.entries(elementDefsByCategory).map(([id, items]) => ({ id, items }))
