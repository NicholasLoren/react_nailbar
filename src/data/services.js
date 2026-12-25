// Every service has a listing row on /services and its own landing page at
// /services/<slug> (src/templates/pages/service.html), built with its own
// title, description, Service + FAQ structured data and breadcrumbs.
//
// Copy rule: describe only what the salon actually offers. Prices, timings
// and product brands are not stated unless the salon has confirmed them.

const PHONE = '+256 772 054 361'

export const services = [
  {
    slug: 'manicures',
    title: 'Manicures',
    subtitle: 'Beauty Bliss',
    booking: 'Manicure',
    description:
      "You'd never go anywhere without your nails looking fresh to death. Our luxe service includes nail & cuticle care, Epsom salt scrub exfoliation, can't-live-without massage, and your choice of polish.",
    features: [
      'Nail & cuticle care',
      'Epsom salt scrub exfoliation',
      'Relaxing hand massage',
      'Premium polish application',
      'Nail art options',
    ],
    image: '/images/french-white-gold-floral-02.webp',
    reverse: false,
    page: {
      seoTitle: 'Manicures in Kampala: French & Nail Art',
      metaDescription:
        'Luxury manicures in Kampala at The Nail Bar UG: cuticle care, Epsom salt scrub, hand massage and your choice of polish or nail art. Walk-ins welcome, open 7 days.',
      h1: 'Manicures in Kampala',
      intro:
        'Clean shapes, healthy cuticles and a flawless finish. Our manicures at The Cube in Kampala are a proper pause in your week: unhurried care, a relaxing hand massage and colour that looks good for days.',
      body: [
        'Every manicure starts with the basics done properly. We shape your nails to suit your hands, gently care for the cuticles and exfoliate with an Epsom salt scrub so your skin feels soft and refreshed. A relaxing hand massage follows before we move on to colour.',
        'Choose a classic polish, a clean French tip or add nail art: florals, gold accents, chrome, hearts or a design you bring from Instagram. Not sure what suits you? Our technicians are happy to suggest shades and shapes for your skin tone and lifestyle.',
      ],
      expect: [
        ['Consultation', 'Tell us the look you want: natural, classic French or full nail art.'],
        ['Prep & care', 'Shaping, cuticle care and an Epsom salt scrub for soft hands.'],
        ['Massage', 'A relaxing hand massage to unwind before colour.'],
        ['Colour & finish', 'Polish or nail art, finished with a glossy top coat.'],
      ],
      gallery: [
        { src: '/images/pink-french-red-floral-nails-02.webp', alt: 'Pink French manicure with red floral accent nails' },
        { src: '/images/white-french-daisy-nails-01.webp', alt: 'White French manicure with daisy nail art' },
        { src: '/images/nude-gold-outline-heart-nails.webp', alt: 'Nude manicure with gold outline heart design' },
        { src: '/images/31.webp', alt: 'Pink gel manicure with gold foil accents' },
        { src: '/images/french-white-gold-floral-01.webp', alt: 'White French manicure with gold floral accent' },
        { src: '/images/white-french-3d-flower-01.webp', alt: 'French tip manicure with 3D flower accent' },
      ],
      video: 'milky-french-manicure',
      faqs: [
        ['Do I need to book a manicure in advance?',
          `Walk-ins are welcome, but booking ahead guarantees your preferred time. Book online or call us on ${PHONE}.`],
        ['Can I add nail art to my manicure?',
          'Yes. You can add anything from a simple accent nail to a full set of hand-painted designs, florals, chrome or gold details.'],
        ['How much does a manicure cost?',
          `It depends on the finish and any nail art you choose. We always confirm the price before we begin, or call ${PHONE} for a quote.`],
        ['When are you open?',
          'Monday to Saturday from 9 AM to 9 PM, and Sunday from 9 AM to 7 PM, at The Cube, First Floor, Kampala.'],
      ],
    },
  },
  {
    slug: 'pedicures',
    title: 'Pedicures',
    subtitle: 'Glamour Touch',
    booking: 'Pedicure',
    description:
      'Our luxe service includes a soak in your choice of essential oil, nail and cuticle care, callus reduction, Epsom salt scrub exfoliation, massage, essential oil hot towel wrap, and your choice of polish.',
    features: [
      'Essential oil foot soak',
      'Callus reduction',
      'Epsom salt scrub',
      'Relaxing foot massage',
      'Hot towel treatment',
      'Polish application',
    ],
    image: '/images/42.webp',
    reverse: true,
    page: {
      seoTitle: 'Spa Pedicures in Kampala',
      metaDescription:
        'Relaxing spa pedicures in Kampala at The Nail Bar UG: essential oil soak, callus reduction, Epsom salt scrub, foot massage, hot towel wrap and polish. Open 7 days.',
      h1: 'Pedicures in Kampala',
      intro:
        'Kampala days are hard on your feet. Our spa pedicure is designed to undo all of it: a warm essential oil soak, smooth heels, a long foot massage and fresh, glossy toes.',
      body: [
        'Your pedicure begins with a soak in your choice of essential oil while you settle into our pedicure chairs. We then take care of nails and cuticles, reduce calluses and exfoliate with an Epsom salt scrub, leaving your feet soft and smooth.',
        'Next comes the part most clients wait for: a relaxing foot massage and an essential oil hot towel wrap. We finish with your choice of polish or toe art, so your feet are ready for sandals the moment you walk out.',
      ],
      expect: [
        ['Essential oil soak', 'Warm soak in your choice of essential oil to soften and relax.'],
        ['Nail & skin care', 'Nail shaping, cuticle care and callus reduction.'],
        ['Scrub & massage', 'Epsom salt exfoliation, foot massage and a hot towel wrap.'],
        ['Polish', 'Your choice of colour or toe art, finished with a top coat.'],
      ],
      // Only one real pedicure photo so far: it's the hero, and "Our Work"
      // shows the salon video on its own until more pedicure photos exist.
      hero: { src: '/images/42.webp', alt: 'Nail technician giving a pedicure at The Nail Bar UG' },
      gallery: [],
      video: 'manicure-pedicure-process',
      faqs: [
        ['What is included in a pedicure?',
          'An essential oil foot soak, nail and cuticle care, callus reduction, an Epsom salt scrub, a foot massage, an essential oil hot towel wrap and your choice of polish.'],
        ['Can I get a manicure and pedicure together?',
          'Yes, and our mani + pedi packages are the full treat. Mention it when you book so we can plan enough time for both.'],
        ['How much does a pedicure cost?',
          `Prices depend on the finish you choose. We confirm the price before we begin, or call ${PHONE} for a quote.`],
        ['Do you accept walk-ins for pedicures?',
          'Yes, walk-ins are welcome. Booking ahead guarantees your slot, especially on weekends.'],
      ],
    },
  },
  {
    slug: 'acrylic-nails',
    title: 'Acrylic Nails',
    subtitle: 'Luxury Extensions',
    booking: 'Acrylic Nails',
    description:
      'Acrylic nails remain a firm favorite in nail grooming, being a lady of leisure is purely justified by your acrylic nails. Perfect for adding length and strength to your natural nails.',
    features: [
      'Custom length & shape',
      'Durable acrylic application',
      'French tips available',
      'Nail art designs',
      'Long-lasting results',
    ],
    image: '/images/red-french-tip-chrome-03.webp',
    reverse: false,
    page: {
      seoTitle: 'Acrylic Nails in Kampala: Almond & Stiletto',
      metaDescription:
        'Get acrylic nails in Kampala at The Nail Bar UG. Custom length and shape, almond, stiletto, coffin and French tips, chrome and hand-painted nail art. Book today.',
      h1: 'Acrylic Nails in Kampala',
      intro:
        'Length, strength and drama. Our acrylic sets are sculpted to the exact length and shape you want, from soft almonds to bold stilettos, and finished with the details that make them yours.',
      body: [
        'Acrylic is a durable choice for adding length and strength to your natural nails. Our technicians sculpt each set to suit your hands: almond, stiletto, coffin, square or oval, as short or as long as you like.',
        'Then the fun part: red chrome French tips, black-and-white swirls, 3D florals, glitter or a clean nude. Bring a picture or let us design something for you. Your nails will be the first thing people notice.',
      ],
      expect: [
        ['Choose your look', 'Pick length, shape and design, or bring an inspiration photo.'],
        ['Prep', 'We prepare your natural nails so the acrylic bonds cleanly.'],
        ['Sculpt & shape', 'Acrylic is applied and shaped to your chosen length and style.'],
        ['Design & finish', 'Colour, French tips or nail art, sealed with a glossy finish.'],
      ],
      gallery: [
        { src: '/images/red-stiletto-3d-flower-nails.webp', alt: 'Red stiletto acrylic nails with 3D flowers' },
        { src: '/images/red-french-tip-chrome-01.webp', alt: 'Red chrome French tip acrylic nails' },
        { src: '/images/black-white-swirl-stiletto-nails-02.webp', alt: 'Black and white swirl stiletto acrylic nails' },
        { src: '/images/red-french-tip-chrome-02.webp', alt: 'Pearl and red French acrylic nails' },
        { src: '/images/black-white-swirl-stiletto-nails-01.webp', alt: 'Long black and white French stiletto acrylics' },
        { src: '/images/red-french-tip-chrome-05.webp', alt: 'Red French tip almond acrylic nails' },
      ],
      video: 'red-french-almond-nails',
      faqs: [
        ['How long do acrylic nails last?',
          'Acrylics are long-lasting. As your natural nails grow, they are usually refilled every two to three weeks to keep them looking fresh.'],
        ['Can I choose any shape and length?',
          'Yes. We do almond, stiletto, coffin, square and oval shapes in any length, from short and practical to long and dramatic.'],
        ['Do you do nail art on acrylics?',
          'Absolutely. French tips, chrome, glitter, 3D flowers, swirls and hand-painted designs are all available.'],
        ['How much do acrylic nails cost?',
          `The price depends on length, shape and design. We confirm it before we begin, or call ${PHONE} for a quote.`],
      ],
    },
  },
  {
    slug: 'artificial-nails',
    title: 'Artificial Nails',
    subtitle: 'Enhanced Beauty',
    booking: 'Artificial Nails',
    description:
      'Artificial nails are a good way to add strength and length to your natural nails. Great for anyone with nails lacking in natural wow factor.',
    features: [
      'Strength enhancement',
      'Length customization',
      'Natural-looking finish',
      'Damage protection',
      'Professional application',
    ],
    image: '/images/white-french-3d-flower-02.webp',
    reverse: true,
    page: {
      seoTitle: 'Artificial Nails & Extensions in Kampala',
      metaDescription:
        'Artificial nails and nail extensions in Kampala at The Nail Bar UG. Add length and strength with a natural-looking finish, French tips or custom nail art. Book now.',
      h1: 'Artificial Nails & Nail Extensions',
      intro:
        'Short, weak or uneven nails? Artificial nails give you instant length and strength with a natural-looking finish, so you can have the hands you want while your own nails are protected underneath.',
      body: [
        'Artificial nails are a great option if your natural nails break easily or just don\'t grow the way you\'d like. We add length and strength and shape everything so the result looks natural and suits your hands.',
        'Keep it subtle with a nude or classic French, or go bold with leopard print, tortoiseshell, swirls or gold details. Ask our technicians which option works best for your nails and your routine.',
      ],
      expect: [
        ['Consultation', 'We look at your natural nails and talk through length, shape and finish.'],
        ['Prep', 'Your natural nails are cleaned and prepared.'],
        ['Application', 'Extensions are applied and shaped for a natural look.'],
        ['Finish', 'Colour, French tips or nail art to complete the set.'],
      ],
      gallery: [
        { src: '/images/gold-charm-nude-nails-01.webp', alt: 'Nude artificial nails with gold charms' },
        { src: '/images/white-french-3d-flower-02.webp', alt: 'White French artificial nails with 3D flower' },
        { src: '/images/leopard-print-french-tips-02.webp', alt: 'Leopard print French tip nail extensions' },
        { src: '/images/black-white-tortoiseshell-mix-nails.webp', alt: 'Black, white and tortoiseshell nail extensions' },
        { src: '/images/teal-white-swirl-nails-02.webp', alt: 'Teal and white swirl nails with silver glitter' },
        { src: '/images/gold-outline-french-almond-nails.webp', alt: 'Almond nails with gold outline French tips' },
      ],
      video: 'black-white-french-mix-nails',
      faqs: [
        ['What is the difference between acrylic and artificial nails?',
          'Acrylic is one way of creating artificial nails. When you visit, our technicians will recommend the best option for your natural nails and the look you want.'],
        ['Will artificial nails look natural?',
          'They can. We shape the length and finish to suit your hands, and a nude or soft French finish looks especially natural.'],
        ['Do artificial nails damage natural nails?',
          'When they are applied and removed properly, artificial nails protect your natural nails underneath. Avoid picking them off: come in and we will remove them safely.'],
        ['How much do artificial nails cost?',
          `The price depends on length and design. We confirm it before we begin, or call ${PHONE} for a quote.`],
      ],
    },
  },
  {
    slug: 'gel-builder-nails',
    title: 'Gel Builder Nails',
    subtitle: 'Long-Lasting Shine',
    booking: 'Gel Builder Nails',
    description:
      'No-chip, long-lasting gel color offering incredible shine that lasts up to two weeks. Perfect for busy schedules, extended vacations or any occasion.',
    features: [
      '2-week lasting power',
      'No-chip formula',
      'Incredible shine',
      'Quick application',
      'Perfect for busy lifestyles',
    ],
    image: '/images/red-french-tip-chrome-04.webp',
    reverse: false,
    page: {
      seoTitle: 'Gel Builder Nails in Kampala',
      metaDescription:
        'Gel builder nails in Kampala at The Nail Bar UG: no-chip, high-shine gel colour that lasts up to two weeks. Chrome, French and nail art options. Book today.',
      h1: 'Gel Builder Nails in Kampala',
      intro:
        'High shine that lasts. Gel builder nails give you no-chip colour that lasts up to two weeks, so your nails stay perfect through busy weeks, holidays and every event in between.',
      body: [
        'Gel is a great choice if you want your nails to look freshly done for longer. The finish is glossy, strong and chip-resistant, ideal for busy schedules, travel or special occasions when you don\'t want to think about your nails.',
        'Choose a rich solid colour like chocolate brown or emerald, a chrome finish, a glitter French or add hand-painted art. Our technicians will help you pick a shade and shape that suits you.',
      ],
      expect: [
        ['Choose your colour', 'Pick a shade, chrome or design. We\'re happy to advise.'],
        ['Prep', 'Nails are shaped and prepared so the gel lasts.'],
        ['Build & cure', 'Gel is applied in thin layers and cured for strength and shine.'],
        ['Finish', 'A high-gloss top coat, ready to go with no drying time.'],
      ],
      gallery: [
        { src: '/images/chocolate-brown-gold-nails-01.webp', alt: 'Chocolate brown gel nails with gold accents' },
        { src: '/images/green-gold-chrome-nails.webp', alt: 'Green chrome gel nails with gold details' },
        { src: '/images/red-french-tip-chrome-04.webp', alt: 'Red chrome French gel nails' },
        { src: '/images/orange-pink-aura-nails-02.webp', alt: 'Orange and pink aura gel nails' },
        { src: '/images/pastel-tropical-floral-nails-02.webp', alt: 'Pastel tropical floral gel nail art' },
        { src: '/images/chocolate-brown-gold-nails-02.webp', alt: 'Brown and nude gel nails with gold rings' },
      ],
      video: 'nail-art-clip-02',
      faqs: [
        ['How long do gel builder nails last?',
          'Gel colour lasts up to two weeks without chipping, which makes it ideal for busy schedules and holidays.'],
        ['Is there drying time with gel?',
          'No. Gel is cured during your appointment, so your nails are dry and ready the moment you leave.'],
        ['Can I get nail art with gel?',
          'Yes. Chrome, glitter, French tips, florals and hand-painted designs all work beautifully with gel.'],
        ['How much do gel builder nails cost?',
          `The price depends on the finish and design. We confirm it before we begin, or call ${PHONE} for a quote.`],
      ],
    },
  },
  {
    slug: 'ombre-nails',
    title: 'Ombre Nails',
    subtitle: 'Gradient Perfection',
    booking: 'Ombre Nails',
    description:
      "When you think of ombre nails, your mind might jump to the basic nude and white, but there are a lot of different colors to explore. Make it bold or keep it classic.",
    features: [
      'Custom color gradients',
      'Nude & white classics',
      'Colorful variations',
      'Smooth transitions',
      'Instagram-worthy results',
    ],
    image: '/images/white-glitter-french-ombre-02.webp',
    reverse: true,
    page: {
      seoTitle: 'Ombre & Baby Boomer Nails in Kampala',
      metaDescription:
        'Ombre nails in Kampala at The Nail Bar UG: classic nude-to-white baby boomer, glitter ombre, aura nails and bold colour gradients with smooth, seamless blends.',
      h1: 'Ombre Nails in Kampala',
      intro:
        'Soft, seamless and endlessly versatile. Ombre nails blend one colour into another, from the timeless nude-to-white "baby boomer" to glitter fades and bold, bright gradients.',
      body: [
        'The classic nude and white ombre is elegant enough for every day and every occasion. But ombre doesn\'t have to stop there: try a glitter fade, a blush pink with dotted accents, or a vivid aura gradient that glows from the centre of each nail.',
        'Our technicians blend each colour carefully for a smooth transition with no harsh lines. Bring a photo of the look you love, or let us suggest a colour combination that complements your skin tone.',
      ],
      expect: [
        ['Pick your colours', 'Classic nude and white, glitter or a bold colour combination.'],
        ['Prep', 'Nails are shaped and prepared for an even base.'],
        ['Blend', 'Colours are layered and blended for a seamless gradient.'],
        ['Finish', 'Sealed with a glossy top coat, plus optional accents.'],
      ],
      gallery: [
        { src: '/images/white-glitter-french-ombre-02.webp', alt: 'White glitter French ombre nails' },
        { src: '/images/white-glitter-french-ombre-01.webp', alt: 'Glitter ombre French tip nails' },
        { src: '/images/blush-pink-dotted-ombre-nails.webp', alt: 'Blush pink ombre nails with dot art' },
        { src: '/images/orange-pink-aura-nails-02.webp', alt: 'Orange and pink aura gradient nails' },
        { src: '/images/orange-pink-aura-nails-01.webp', alt: 'Bright aura ombre nails on short natural nails' },
        { src: '/images/teal-white-swirl-nails-01.webp', alt: 'Teal and white nails with glitter detail' },
      ],
      video: null,
      faqs: [
        ['What are baby boomer nails?',
          'Baby boomer nails are a soft nude-to-white ombre. It\'s a classic, elegant look that suits any occasion.'],
        ['Can ombre nails be done in any colour?',
          'Yes. Beyond nude and white, we blend glitter, pinks, bright aura gradients and almost any colour combination you like.'],
        ['Can I add nail art to ombre nails?',
          'Of course. Dots, florals, glitter and accent nails all pair well with an ombre base.'],
        ['How much do ombre nails cost?',
          `The price depends on length and design. We confirm it before we begin, or call ${PHONE} for a quote.`],
      ],
    },
  },
  {
    slug: 'lash-extensions',
    title: 'Lash Extensions',
    subtitle: 'Captivating Eyes',
    booking: 'Eyelashes',
    description:
      'Wake up with lashes that are already done. Lash extensions add length, curl and fullness to your natural lashes, so your eyes look defined without mascara.',
    features: [
      'Lash consultation',
      'Natural to full, glamorous looks',
      'Extensions applied to your natural lashes',
      'Comfortable, relaxing appointment',
      'Aftercare advice',
    ],
    image: '/images/5.webp',
    reverse: false,
    page: {
      seoTitle: 'Lash Extensions in Kampala',
      metaDescription:
        'Eyelash extensions in Kampala at The Nail Bar UG, The Cube. Natural to glamorous looks that add length, curl and fullness. Open 7 days, walk-ins welcome.',
      h1: 'Lash Extensions in Kampala',
      intro:
        'Defined, fluttery lashes every morning, no mascara needed. Lash extensions at The Nail Bar UG add length, curl and fullness to your natural lashes, from a soft everyday look to full glamour.',
      // No lash photos yet: the hero is the salon front (eyelashes are listed
      // on the window) and the photo section is skipped until real ones exist.
      hero: { src: '/images/5.webp', alt: 'The Nail Bar UG salon at The Cube, Kampala, with eyelashes and eyebrows listed on the window' },
      body: [
        'Lash extensions are applied to your own natural lashes to make them look longer and fuller. Because the look lasts, your eyes stay defined through workouts, workdays and nights out, without mascara or lash curlers.',
        'Tell us the look you are after: soft and natural for every day, or fuller and more dramatic for an occasion. Our technician will talk you through the options and recommend a style that suits your eye shape.',
      ],
      expect: [
        ['Consultation', 'We talk through the look you want and what suits your eyes.'],
        ['Prep', 'Your natural lashes are cleansed so the extensions hold well.'],
        ['Application', 'Lie back and relax while your extensions are applied.'],
        ['Aftercare', 'We share simple tips to keep your lashes looking their best.'],
      ],
      gallery: [],
      video: null,
      faqs: [
        ['How long do lash extensions last?',
          'Extensions shed naturally along with your own lashes, so most people come back for a top-up after a few weeks to keep them full.'],
        ['Do lash extensions damage natural lashes?',
          'When applied professionally to your natural lashes and cared for properly, they should not. Avoid pulling or picking at them: come in and we will help.'],
        ['How should I care for my lash extensions?',
          'Avoid rubbing your eyes and oil-based products around the eyes, and brush them gently. We will give you aftercare advice at your appointment.'],
        ['How much do lash extensions cost?',
          `The price depends on the look you choose. We confirm it before we begin, or call ${PHONE} for a quote.`],
      ],
    },
  },
  {
    slug: 'eyebrow-shaping',
    title: 'Eyebrow Shaping',
    subtitle: 'Frame Your Face',
    booking: 'Eyebrow Shaping',
    description:
      'Well-shaped brows frame your whole face. We tidy and shape your eyebrows to suit your features, for a clean, defined look that still looks like you.',
    features: [
      'Brow consultation',
      'Shape tailored to your face',
      'Tidy, clean definition',
      'Natural or more defined finish',
      'Quick appointment',
    ],
    image: '/images/7.webp',
    reverse: true,
    page: {
      seoTitle: 'Eyebrow Shaping in Kampala',
      metaDescription:
        'Eyebrow shaping in Kampala at The Nail Bar UG, The Cube. Brows tidied and shaped to suit your face, for a clean, natural or more defined look. Walk-ins welcome.',
      h1: 'Eyebrow Shaping in Kampala',
      intro:
        'The right brow shape lifts and frames your whole face. We tidy and shape your eyebrows to suit your features, so you leave looking polished, defined and still completely you.',
      hero: { src: '/images/7.webp', alt: 'The Nail Bar UG beauty team at the salon in Kampala' },
      body: [
        'Everyone\'s brows are different, so we start by looking at your natural shape and talking about the look you want. Then we tidy and shape them to balance your features, whether you prefer a soft, natural brow or something more defined.',
        'Eyebrow shaping is a quick appointment that pairs perfectly with a manicure, pedicure or lash extensions, so you can leave fully done in one visit.',
      ],
      expect: [
        ['Consultation', 'We look at your natural brows and the shape you want.'],
        ['Mapping', 'We plan a shape that balances your features.'],
        ['Shaping', 'Your brows are tidied and shaped for clean definition.'],
        ['Finish', 'A final check so both brows look balanced and polished.'],
      ],
      gallery: [],
      video: null,
      faqs: [
        ['How often should I get my eyebrows shaped?',
          'It depends on how fast your brows grow. Many people book a tidy-up every few weeks to keep the shape clean.'],
        ['Can you fix over-plucked or uneven brows?',
          'We will shape what you have to look as balanced as possible and advise you on letting areas grow back for a fuller shape over time.'],
        ['Can I combine brows with other treatments?',
          'Yes. Brow shaping pairs well with lash extensions, manicures and pedicures. Mention it when you book so we can plan your time.'],
        ['How much does eyebrow shaping cost?',
          `We confirm the price before we begin, or call ${PHONE} for a quote.`],
      ],
    },
  },
]

// Hero photo: an explicit `page.hero`, else the first gallery photo
export const getHero = (s) => s.page.hero || s.page.gallery[0]
export const getService = (slug) => services.find((s) => s.slug === slug)
export const servicePath = (s) => `/services/${s.slug}`
