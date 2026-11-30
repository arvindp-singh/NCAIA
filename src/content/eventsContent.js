export const eventsPageContent = {
  header: {
    title: 'Our Events',
    subtitle:
      "A collection of moments from NCAIA's gatherings — celebrating community, culture, and connection.",
  },
  events: [
    {
      id: 'dcmwelcome',
      badge: 'Looking Back',
      title: 'Past DCM Welcome Event',
      description:
        'A look back at our previous DCM Welcome event — celebrating community, culture, and connection.',
      theme: 'dark',
      grid: 'grid-cols-2 md:grid-cols-4',
      minImageHeight: 'min-h-[200px]',
      images: [
        { src: '/images/events/dcm/01-awards.jpg', alt: 'Group photo at the DCM Welcome event with award plaque presentations', label: 'Awards Presentation' },
        { src: '/images/events/dcm/02-stage.jpg', alt: 'Group of attendees on stage at the DCM Welcome event', label: 'On Stage' },
        { src: '/images/events/dcm/03-reception.jpg', alt: 'Group portrait of guests at the DCM Welcome reception', label: 'Welcome Reception' },
        { src: '/images/events/dcm/04-guests.jpg', alt: 'Ten guests posing at the DCM Welcome event', label: 'Guests Together' },
        { src: '/images/events/dcm/05-banquet.jpg', alt: 'Group of eleven attendees behind a dining table at the DCM Welcome event', label: 'Banquet Table' },
        { src: '/images/events/dcm/06-members.jpg', alt: 'Seven women posing in a line at the DCM Welcome event', label: 'Community Members' },
        { src: '/images/events/dcm/07-group.jpg', alt: 'Group of fourteen people posing at the DCM Welcome event', label: 'Event Group' },
        { src: '/images/events/dcm/08-attire.jpg', alt: 'Seven women in traditional attire at the DCM Welcome event', label: 'In Traditional Attire' },
        { src: '/images/events/dcm/09-flag.jpg', alt: 'Four people posing in front of the Indian flag backdrop at the DCM Welcome event', label: 'Flag Backdrop' },
        { src: '/images/events/dcm/10-portrait.jpg', alt: 'Group of twelve adults posing together at the DCM Welcome event', label: 'Group Portrait' },
      ],
    },
    {
      id: 'rajivfarewell',
      badge: 'A Special Farewell',
      title: 'Rajiv Ahuja Farewell',
      description:
        'Honoring Rajiv Ahuja for his dedication and contributions to the Indian American community.',
      theme: 'light',
      grid: 'grid-cols-1 md:grid-cols-3',
      minImageHeight: 'min-h-[280px]',
      images: [
        { src: '/images/events/rajiv/01-plaque.jpeg', alt: 'Rajiv Ahuja holding a framed plaque at his farewell event', label: 'Honoring Rajiv Ahuja' },
        { src: '/images/events/rajiv/02-group.jpeg', alt: 'Group of attendees posing at the Rajiv Ahuja farewell event', label: 'Group Photo' },
        { src: '/images/events/rajiv/03-gathering.jpeg', alt: 'Community members gathered at the Rajiv Ahuja farewell', label: 'Community Gathering' },
      ],
    },
  ],
};