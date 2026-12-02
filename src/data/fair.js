/*
  The university fair section on the home page (and its "University fair" nav link).
  Both hide themselves automatically once the last date has passed.
  For a new fair, change the name, hosts, poster image link and dates (YYYY-MM-DD, Hanoi time).
*/
const FAIR = {
  name: 'World University Fair 2026',
  hosts: 'Hosted by Concordia International School Hanoi and Saigon South International School',
  poster: 'https://hearts2hands.s3.ap-southeast-2.amazonaws.com/assets/images/University+Fair+Poster+2026.jpg',
  dates: [
    { city: 'Hanoi', date: '2026-04-08' },
    { city: 'Ho Chi Minh City', date: '2026-04-13' },
  ],
}

export default FAIR
