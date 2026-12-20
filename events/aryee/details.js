// Baby Aryee's outdooring: every detail that may change is here.
// Leave something blank ('') and the page hides it. Never put a made-up phone number here.
// IMPORTANT: anyone can read this file. Do not write her full name here before the ceremony if it is a secret.
window.EVENT = {
  name: 'Baby Aryee',
  invitedBy: 'Mr. Aryee',             // on the Welcome page: 'A special invitation from …'
  parents: 'Mr. Aryee and Family',    // signs the thank-you page and card

  // Numbers guests can reach. whatsapp: false hides the WhatsApp button for that number.
  phones: [
    { number: '0546270505', whatsapp: true },
    { number: '0244686302', whatsapp: true },
  ],

  venue: 'Aryee Residence', // like 'Global View Hotel'; only the town shows until venueConfirmed is true
  town: 'Buduburam, Kasoa',
  landmark: 'Near the Budumburam 2 TotalEnergies filling station', // like "Opposite the main station"
  pin: '5.5183100,-0.4714040',         // the exact spot on Google Maps; blank searches by name instead
  mapCode: 'GG9H+8CH Buduburam, Ghana', // the same spot as a Google code, for guests' calendars
  venueConfirmed: true,   // change to true once the family has confirmed the venue

  // Order of the day (the family has none; blank hides the section), like: { time: '10:00 AM', title: 'Guests arrive' },
  programme: [],

  // Guests can share photos from this moment (Ghana time). Before it, the album shows a note instead. Blank means open now.
  photosOpen: '2026-12-27T06:00:00Z',

  // Family portraits, like: 'img/portrait1.webp'
  portraits: [],
}
