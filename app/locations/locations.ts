// Data for the film-locations draft (to live at locations.ronakramnani.com).
// `photos` holds one or two images: a real photo's URL or a path in
// public/locations/ (e.g. '/locations/field-1.jpg'). A CSS gradient also works
// as a stand-in until a location has real photos.

export type Location = {
  name: string
  address: string
  photos: string[]
}

const HAYDEN_LISTING = 'https://images1.showcase.com/i2'

export const locations: Location[] = [
  {
    name: 'Humaning Field',
    address: 'Stonehaven Dr, Dallas, TX 75254',
    // Bert Fields Park, at the end of Stonehaven Dr — the only photo online is
    // the park sign on the Dallas Park & Recreation page.
    photos: [
      'https://www.dallasparks.org/ImageRepository/Path?filePath=%2f00000000-0000-0000-0000-000000000000%5c32%5c40%2f100_5732_201403271328035903.JPG',
    ],
  },
  {
    name: 'Seventh Heaven Warehouse',
    address: '1735 Hayden Dr, Carrollton, TX 75006',
    // From the 1725-1745 Hayden Dr lease listing on Showcase/LoopNet
    // (showcase.com/1725-1745-hayden-dr-carrollton-tx-75006/26533929/).
    photos: [
      `${HAYDEN_LISTING}/5hMBeNKO2iIlZ4gKOff3rctOIso17jWhQQkOu1i48zA/114/image.jpg`,
      `${HAYDEN_LISTING}/s-MsZqVoZVyDKLlDIs7dXQjUWaG0loNmfH0vu5OkPEs/114/image.jpg`,
    ],
  },
]
