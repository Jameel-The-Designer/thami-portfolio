/*
 * Content Creation showcase: all copy lives here.
 *
 * Edit text freely. Rules:
 *  - draft: true            -> copy not yet signed off. Set to false once approved.
 *  - roleConfirmed: false   -> the "Role" line is a placeholder. Set the real role and flip to true.
 *  - No em dashes in copy (house rule).
 *  - Describe only what is visible. No invented clients, metrics, results or quotes.
 *
 * Media files live in /assets/content-creation/<id>-loop.mp4 (card), <id>.mp4 (modal), <id>.webp (poster).
 * Order of `items` is the order on the page.
 */
window.CC_SHOWCASE = {
  categories: [
    { id: 'brand-films',        label: 'Brand Films',          defaultRole: 'Content direction and edit' },
    { id: 'event-content',      label: 'Event Content',        defaultRole: 'Event content direction' },
    { id: 'showroom-try-ons',   label: 'Showroom Try-Ons',     defaultRole: 'Content direction' },
    { id: 'studio-styling',     label: 'Studio & Styling',     defaultRole: 'Content and styling direction' },
    { id: 'behind-the-scenes',  label: 'Behind the Scenes',    defaultRole: 'Behind-the-scenes content' },
    { id: 'motion-display',     label: 'Motion & Display Ads', defaultRole: 'Motion design and layout' },
    { id: 'sport-performance',  label: 'Sport & Performance',  defaultRole: 'Content direction' }
  ],

  items: [
    {
      id: 'meet-the-space', category: 'brand-films', draft: true, roleConfirmed: false, hasAudio: true,
      brand: 'Freckle Eyewear',
      title: 'Meet the Space',
      whatItIs: 'A visitor steps out of a lift at Sandton City Office Tower and into the showroom: magazines on marble, a Mont Blanc display, a rimless try-on, champagne being poured, Cartier cases and a gloved handover of an orange Freckle Eyewear bag.',
      whatWeDid: 'A cinematic arrival-to-purchase story built from product and detail shots.',
      whyItWorks: 'It takes the viewer through the whole visit in under a minute.'
    },
    {
      id: 'framed-new-collection', category: 'showroom-try-ons', draft: true, roleConfirmed: false, hasAudio: true,
      brand: 'Freckle Eyewear',
      title: 'FRAMED: New Collection Lands',
      whatItIs: 'Three guests try frames in the showroom under the line "POV: The new collection just landed in the showroom", ending on shelves of Loewe, Fendi, Miu Miu, Prada and Tom Ford.',
      whatWeDid: 'A POV caption over quick try-on cuts, closing on the brand shelf.',
      whyItWorks: 'The caption gives a reason to keep watching and the last shot shows the range.'
    },
    {
      id: 'sundowners-in-the-garden', category: 'event-content', draft: true, roleConfirmed: false, hasAudio: true,
      brand: 'Freckle Eyewear',
      title: 'Sundowners in the Garden',
      whatItIs: 'A garden event: fabric draped in the trees, an outdoor bar, guests toasting, illustrated Freckle Eyewear cards on a table and golden-hour seating, with a drink-responsibly bar along the bottom.',
      whatWeDid: 'Daylight-to-sunset coverage with branded print details.',
      whyItWorks: 'The branding sits inside the event, not pasted on top of it.'
    },
    {
      id: 'im-wearing-bottega-veneta', category: 'studio-styling', draft: true, roleConfirmed: false, hasAudio: true,
      brand: 'Freckle Eyewear',
      title: "I'm Wearing: Bottega Veneta",
      whatItIs: 'A studio look captioned "I\'m wearing...", gold cat-eye sunglasses, the Bottega Veneta name over close-ups and a "Shop Bottega Veneta" card pointing to freckleeyewear.com.',
      whatWeDid: 'A five-second styling format: full look, close-up, brand name, shop card.',
      whyItWorks: 'Brand, product and where to buy, all in five seconds.'
    },
    {
      id: 'airport-ad-bvlgari-tom-ford', category: 'motion-display', draft: true, roleConfirmed: false, hasAudio: true,
      brand: 'Freckle Eyewear',
      title: 'Airport Screen Ad: Bvlgari and Tom Ford',
      whatItIs: 'A vertical screen ad framed with O.R. Tambo and airports.co.za branding, cutting Bvlgari and Tom Ford Défilé Autumn | Winter 2026 footage into a Visit Us card for the DF29 shop, the kiosk and Sandton City.',
      whatWeDid: 'A branded frame built around the brand footage, closing on store locations.',
      whyItWorks: 'The logo is on every frame and the end card says exactly where to go.'
    },
    {
      id: 'creating-shades-in-the-city', category: 'behind-the-scenes', draft: true, roleConfirmed: false, hasAudio: false,
      brand: 'Freckle Eyewear',
      title: 'Creating Shades in the City',
      whatItIs: '"Behind The Scenes" over a crew filming talent at a restaurant, on a Gautrain platform and train, on a city street and at a rooftop bar at sunset.',
      whatWeDid: 'Showed the production itself: crew, gimbal and locations.',
      whyItWorks: 'You see the scale of the shoot and the city it was shot in.'
    },
    {
      id: 'new-showroom-sandton', category: 'brand-films', draft: true, roleConfirmed: false, hasAudio: true,
      brand: 'Freckle Eyewear',
      title: 'A New Showroom Opens in Sandton',
      whatItIs: 'A launch film: a dessert table, a floral tea set, guests trying frames in the showroom and the Freckle logo wall at the entrance.',
      whatWeDid: 'Graded coverage mixing detail shots with guests in frames.',
      whyItWorks: 'The detail shots set a premium tone before any product appears.'
    },
    {
      id: 'money-comes-back', category: 'showroom-try-ons', draft: true, roleConfirmed: false, hasAudio: true,
      brand: 'Freckle Eyewear',
      title: 'Money Comes Back',
      whatItIs: 'A visitor in a tweed blazer tries frames at the mirror under the caption "Money comes back. But sunglasses go out of stock."',
      whatWeDid: 'One caption line over a fast try-on sequence.',
      whyItWorks: 'It creates urgency with a joke, not a discount.'
    },
    {
      id: 'shades-after-dark', category: 'event-content', draft: true, roleConfirmed: false, hasAudio: true,
      brand: 'Freckle Eyewear',
      title: 'Shades After Dark',
      whatItIs: 'A night event: a Loewe and Bvlgari display with the Freckle logo, guests in sunglasses, a group portrait, the venue room and a closing portrait in floral frames.',
      whatWeDid: 'Product first, then guest portraits through the night.',
      whyItWorks: 'Opening on the product makes the party read as a brand moment.'
    },
    {
      id: 'round-frames-one-take', category: 'studio-styling', draft: true, roleConfirmed: false, hasAudio: true,
      brand: 'Freckle Eyewear',
      title: 'Round Frames, One Take',
      whatItIs: 'A woman in a red bow blouse and round tortoiseshell sunglasses turns in front of a backlit arch.',
      whatWeDid: 'A single static setup, with the subject doing the moving.',
      whyItWorks: 'Nothing competes with the frame.'
    },
    {
      id: 'a-mom-in-her-many-looks', category: 'behind-the-scenes', draft: true, roleConfirmed: false, hasAudio: true,
      brand: 'Freckle Eyewear',
      title: 'A Mom in Her Many Looks',
      whatItIs: 'A studio shoot: a white shirt and pearls, a red dress detail, a photographer checking the camera, seated poses by an arched mirror and a final look with a red bag.',
      whatWeDid: 'Outfit changes and the camera\'s point of view cut into one quick reel.',
      whyItWorks: 'Many looks in 17 seconds tells the story without words.'
    },
    {
      id: 'try-on-sandton-towers', category: 'showroom-try-ons', draft: true, roleConfirmed: false, hasAudio: true,
      brand: 'Freckle Eyewear',
      title: 'Try-On at Sandton Towers',
      whatItIs: 'A walkthrough of the showroom: a Tom Ford poster, mirrored shelving, Fendi and Bottega Veneta displays and a guest trying frames on.',
      whatWeDid: 'A handheld walk cut between wide shots, shelf close-ups and one reaction moment.',
      whyItWorks: 'The reaction gives the shelves a human reason to watch.'
    },
    {
      id: 'ten-freckle-years', category: 'event-content', draft: true, roleConfirmed: false, hasAudio: true,
      brand: 'Freckle Eyewear',
      title: 'Ten Freckle Years',
      whatItIs: 'A golden-hour garden event: guests in sunglasses arriving and smiling to camera, then an evening seated shot as the light drops.',
      whatWeDid: 'Guest portraits at golden hour, cut as a celebration reel.',
      whyItWorks: 'Faces and frames together, in good light.'
    },
    {
      id: 'airport-ad-authenticity-seen', category: 'motion-display', draft: true, roleConfirmed: false, hasAudio: false,
      brand: 'Freckle Eyewear',
      title: 'Airport Screen Ad: authenticity seen',
      whatItIs: 'Cartier, Police, Bvlgari and Ferragamo campaign portraits above a fixed "Freckle Eyewear ...authenticity seen" panel, ending on a Visit Us card.',
      whatWeDid: 'A repeatable template: portrait on top, brand panel below.',
      whyItWorks: 'Silent and legible, built for a screen people walk past.'
    },
    {
      id: 'the-reveal', category: 'behind-the-scenes', draft: true, roleConfirmed: false, hasAudio: true,
      brand: 'Freckle Eyewear',
      title: 'The Reveal',
      whatItIs: 'Two women in pink and green prints with red frames, makeup and camera checks on set, then solo shots in green with oversized frames.',
      whatWeDid: 'Behind-the-scenes footage leading into the finished look.',
      whyItWorks: 'The build-up makes the reveal land.'
    },
    {
      id: 'training-day', category: 'sport-performance', draft: true, roleConfirmed: false, hasAudio: true,
      brand: '',
      title: 'Training Day',
      whatItIs: 'An athlete in a Tuks vest wearing sport sunglasses on a training field.',
      whatWeDid: 'A close-to-wide sequence, from the frames down to the footwork.',
      whyItWorks: 'Frames in motion, worn where they are meant to be worn.'
    },
    {
      id: 'showroom-visit-sandton', category: 'showroom-try-ons', draft: true, roleConfirmed: false, hasAudio: true,
      brand: 'Freckle Eyewear',
      title: 'Showroom Visit, Sandton',
      whatItIs: 'One guest explores the showroom: the lounge with its city view, the mirrored shelves and several frames tried on.',
      whatWeDid: 'Followed one visitor from arrival to try-on in a single story.',
      whyItWorks: 'The room, the stock and the experience in one visit.'
    },
    {
      id: 'dinner-and-conversation', category: 'event-content', draft: true, roleConfirmed: false, hasAudio: true,
      brand: 'Freckle Eyewear',
      title: 'Dinner and Conversation',
      whatItIs: 'An intimate dinner: a long candlelit table with orange flowers, a printed seating plan, a host with a microphone and a seated conversation in front of a painted floral screen.',
      whatWeDid: 'Covered the evening from table detail to the talk itself.',
      whyItWorks: 'Moving from detail to conversation makes a small event feel considered.'
    },
    {
      id: 'new-arrivals-styling', category: 'studio-styling', draft: true, roleConfirmed: false, hasAudio: true,
      brand: 'Freckle Eyewear',
      title: 'New Arrivals Styling',
      whatItIs: 'A creator in a sculpted arch set holds Fendi and Celine boxes, then models white, brown and black looks with different frames.',
      whatWeDid: 'Unbox, then style, against one set.',
      whyItWorks: 'The set stays the same, so the frames are what changes.'
    },
    {
      id: 'mothers-day-type-reel', category: 'motion-display', draft: true, roleConfirmed: false, hasAudio: true,
      brand: 'Freckle Eyewear',
      title: "Mother's Day Type Reel",
      whatItIs: 'Type animated on a paper texture ("A mom wears different hats", "Wearing multiple pairs of sunglasses is a badge of honor"), one portrait, then a logo and website end card.',
      whatWeDid: 'Type-on animation with a hand-drawn heart and a single portrait break.',
      whyItWorks: 'The message reads with the sound off.'
    },
    {
      id: 'gift-of-style-for-every-mom', category: 'showroom-try-ons', draft: true, roleConfirmed: false, hasAudio: true,
      brand: 'Freckle Eyewear',
      title: 'A Gift of Style for Every Mom',
      whatItIs: 'Several women try frames in the showroom under the caption "A Gift of Style for Every Mom".',
      whatWeDid: 'Quick cuts of different guests and frames under one gifting line.',
      whyItWorks: 'Lots of faces and frames in 12 seconds.'
    },
    {
      id: 'shades-in-the-city-after-dark', category: 'event-content', draft: true, roleConfirmed: false, hasAudio: true,
      brand: 'Freckle Eyewear',
      title: 'Shades in the City: After Dark',
      whatItIs: 'A dark venue: guests posing in sunglasses, a printed "Shades in the City" newspaper prop, a DJ, and a closing title card reading "Shades in the City: After Dark with Teko Modise".',
      whatWeDid: 'Low-light coverage finished with a title card.',
      whyItWorks: 'It keeps the mood of the night instead of lighting it flat.'
    },
    {
      id: 'garden-setting-concept', category: 'event-content', draft: true, roleConfirmed: false, hasAudio: false,
      brand: '',
      title: 'Garden Setting',
      whatItIs: 'An event setting in motion: an orange spritz tower being poured, a white garden lounge facing a vineyard, and an arch carrying the Valentino name between terracotta urns.',
      whatWeDid: 'Slow, close moves across the set pieces, from the pour to the lounge to the arch.',
      whyItWorks: 'The colour runs from the drinks to the arch, so the set reads as one idea.'
    },
    {
      id: 'new-collection-try-on', category: 'showroom-try-ons', draft: true, roleConfirmed: false, hasAudio: false,
      brand: 'Freckle Eyewear',
      role: 'Content direction. Videography by ACE 92.', // source file was renamed "ACE 92 - Videographer"
      title: 'New Collection Try-On',
      whatItIs: 'A try-on at a glass display, mirror selfies, then leaving with an orange Freckle Eyewear bag.',
      whatWeDid: 'A short try-on story that ends on the bag.',
      whyItWorks: 'The bag shot closes the story on a purchase.'
    },
    {
      id: 'weekend-shades-secured', category: 'showroom-try-ons', draft: true, roleConfirmed: false, hasAudio: true,
      brand: 'Freckle Eyewear',
      title: 'Weekend Shades Secured',
      whatItIs: 'A visitor compares round frames at a table, tries them on and checks the arched mirror, captioned "Securing the weekend shades!"',
      whatWeDid: 'A table-to-mirror try-on with one caption.',
      whyItWorks: 'Real, unhurried choosing.'
    }
  ]
};
