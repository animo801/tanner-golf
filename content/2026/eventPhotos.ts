import type { EventPhotosPage } from '../types'

const dir = '/images/2026/event-photos'

export const eventPhotos: EventPhotosPage = {
  title: 'Event Photos',
  eyebrow: '2026',
  heading: 'Event photos',
  photos: [
    { src: `${dir}/photo-01.jpg`, alt: 'Both teams lined up on the course for a group photo' },
    { src: `${dir}/photo-02.jpg`, alt: 'A player lines up a putt with mountains in the background' },
    { src: `${dir}/photo-03.jpg`, alt: 'Players on the green beyond a greenside bunker' },
    { src: `${dir}/photo-04.jpg`, alt: 'Players gathered around the pin on the green' },
    { src: `${dir}/photo-05.jpg`, alt: 'Players walking across the green under a wide sky' },
    { src: `${dir}/photo-06.jpg`, alt: 'Two players talking on the tee box' },
    { src: `${dir}/photo-07.jpg`, alt: 'Aerial view of a player teeing off beside a lake' },
    { src: `${dir}/photo-08.jpg`, alt: 'Players sharing dinner at a long table' },
    { src: `${dir}/photo-09.jpg`, alt: 'Two players smiling for a selfie in a golf cart' },
    { src: `${dir}/photo-10.jpg`, alt: 'Players on the fairway beneath big clouds and mountains' },
    { src: `${dir}/photo-11.jpg`, alt: 'A player swings from the tee over the water' },
    { src: `${dir}/photo-12.jpg`, alt: 'Players gathered on the green' },
    { src: `${dir}/photo-13.jpg`, alt: 'Players watching a tee shot toward the water' },
    { src: `${dir}/photo-14.jpg`, alt: 'Two players driving a golf cart' },
    { src: `${dir}/photo-15.jpg`, alt: 'Four players from both teams posing arm in arm on the course' },
  ],
}
