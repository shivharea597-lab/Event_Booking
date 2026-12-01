/**
     * EVENTS EASE – CORE APPLICATION ARCHITECTURE
     * Pure Vanilla JavaScript with State Management, Heavy Limelight Google-Style Auth & LocalStorage
     */
    const app = (function () {
      'use strict';

      // 1. Complete 50-Event Catalog (10 per category)
      const defaultEvents = [
        // ==========================================
        // COLLEGE EVENTS (10)
        // ==========================================
        {
          id: 'evt-rbims-fest',
          title: 'RBIMS Udaan 2026: Annual Management & Tech Fest',
          category: 'college',
          categoryLabel: 'College Fest',
          price: 250,
          date: 'Dec 10, 2026',
          time: '09:30 AM - 08:00 PM',
          location: 'Delhi NCR',
          venue: 'RB Institute of Management Studies, Main Auditorium',
          organizer: 'RB Institute of Management Studies',
          seatsLeft: 75,
          image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80',
          description: 'Flagship inter-college fest hosted by RB Institute of Management Studies featuring Business Case Challenges, Coding Sprints, Ad-Mad Show, and DJ Night.'
        },
        {
          id: 'evt-hack-2026',
          title: 'HackHorizon 2026: 36-Hour National Hackathon',
          category: 'college',
          categoryLabel: 'College Tech Fest',
          price: 299,
          date: 'Nov 24, 2026',
          time: '09:00 AM Onwards',
          location: 'Bengaluru',
          venue: 'Campus Innovation Center, Audi 3',
          organizer: 'CS & AI Student Council',
          seatsLeft: 42,
          image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
          description: 'Join over 800 coders competing for ₹2,50,000 in bounties. Build AI agents, Web3 infrastructure, and smart-city prototypes with midnight pizzas and mentorship.'
        },
        {
          id: 'evt-dhwani-fest',
          title: 'Dhwani 2026: Inter-University Cultural Carnival',
          category: 'college',
          categoryLabel: 'College Cultural',
          price: 350,
          date: 'Dec 02, 2026',
          time: '11:00 AM - 10:00 PM',
          location: 'Delhi NCR',
          venue: 'Open Air Amphitheatre',
          organizer: 'University Arts Guild',
          seatsLeft: 110,
          image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80',
          description: 'The pinnacle of collegiate creative rivalry: Battle of the Bands, Street Dance wars, Fashion Runway, and dramatic plays featuring celebrity judges.'
        },
        {
          id: 'evt-iit-robowars',
          title: 'MechStorm 2026: National RoboWars & Drone League',
          category: 'college',
          categoryLabel: 'College Robotics',
          price: 400,
          date: 'Dec 08, 2026',
          time: '10:00 AM - 06:00 PM',
          location: 'Mumbai',
          venue: 'Tech Arena, Engineering Block B',
          organizer: 'Robotics & Automation Society',
          seatsLeft: 60,
          image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
          description: 'High-voltage combat robotics, autonomous line followers, and FPV drone racing with teams from 40+ engineering colleges.'
        },
        {
          id: 'evt-campus-esports',
          title: 'FragFest 2026: Inter-College BGMI & Valorant Cup',
          category: 'college',
          categoryLabel: 'College Esports',
          price: 199,
          date: 'Dec 14, 2026',
          time: '12:00 PM - 09:00 PM',
          location: 'Hyderabad',
          venue: 'Student Activity Center, Gaming Lab',
          organizer: 'Campus Esports Federation',
          seatsLeft: 95,
          image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
          description: 'LAN tournament with live shoutcasting, pro gaming setups, and a ₹1,00,000 prize pool for college squads.'
        },
        {
          id: 'evt-bplan-pitch',
          title: 'E-Cell PitchDeck: Student Startup Championship',
          category: 'college',
          categoryLabel: 'College Entrepreneurship',
          price: 150,
          date: 'Dec 19, 2026',
          time: '10:00 AM - 05:00 PM',
          location: 'Bengaluru',
          venue: 'Incubation Seminar Hall',
          organizer: 'Entrepreneurship Cell',
          seatsLeft: 50,
          image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80',
          description: 'Pitch your campus startup idea to angel investors and incubators for seed grants and mentorship.'
        },
        {
          id: 'evt-lit-mun',
          title: 'National Youth Model United Nations (MUN) 2026',
          category: 'college',
          categoryLabel: 'College Debate',
          price: 499,
          date: 'Dec 21, 2026',
          time: '09:00 AM - 06:00 PM',
          location: 'Delhi NCR',
          venue: 'Senate Convention Hall',
          organizer: 'Literary & Debating Club',
          seatsLeft: 38,
          image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
          description: 'Two days of diplomacy, policy drafting, and crisis committees with delegates from top universities.'
        },
        {
          id: 'evt-code-sprint',
          title: 'ByteBattle: Competitive Programming Marathon',
          category: 'college',
          categoryLabel: 'College Coding',
          price: 149,
          date: 'Jan 05, 2027',
          time: '11:00 AM - 04:00 PM',
          location: 'Hyderabad',
          venue: 'Central Computer Lab 1',
          organizer: 'BCA & MCA Developers Club',
          seatsLeft: 80,
          image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
          description: 'Solve algorithmic challenges in C++, Python, or JavaScript and win internship fast-track vouchers.'
        },
        {
          id: 'evt-fashion-vogue',
          title: 'Campus Couture: Annual Fashion & Lifestyle Show',
          category: 'college',
          categoryLabel: 'College Lifestyle',
          price: 399,
          date: 'Jan 12, 2027',
          time: '06:00 PM - 10:30 PM',
          location: 'Mumbai',
          venue: 'Main Lawn Runway Stage',
          organizer: 'Design & Fashion Society',
          seatsLeft: 65,
          image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80',
          description: 'Student designers showcase sustainable couture, streetwear collections, and live choreography.'
        },
        {
          id: 'evt-alumni-gala',
          title: 'Annual Convocation & Alumni Networking Night',
          category: 'college',
          categoryLabel: 'College Networking',
          price: 599,
          date: 'Jan 18, 2027',
          time: '06:30 PM - 10:00 PM',
          location: 'Bengaluru',
          venue: 'Heritage Banquet Lawn',
          organizer: 'Alumni Relations Committee',
          seatsLeft: 45,
          image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
          description: 'Connect with successful alumni from Fortune 500 companies over dinner, awards, and live acoustic music.'
        },

        // ==========================================
        // WEDDING EVENTS (10)
        // ==========================================
        {
          id: 'evt-udaipur-royal',
          title: 'The Mewar Regal Wedding Showcase & Tasting',
          category: 'wedding',
          categoryLabel: 'Wedding Expo',
          price: 1499,
          date: 'Dec 12, 2026',
          time: '02:00 PM - 09:00 PM',
          location: 'Udaipur',
          venue: 'The Leela Lake Palace Gardens',
          organizer: 'Heritage Knot Designers',
          seatsLeft: 25,
          image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
          description: 'An elite matrimonial showcase tailored for couples planning royal palatial nuptials with degustation menus and mandap concepts.'
        },
        {
          id: 'evt-goa-beach-vows',
          title: 'Bohemian Sunset Beach Wedding Masterclass',
          category: 'wedding',
          categoryLabel: 'Wedding Planning',
          price: 799,
          date: 'Jan 15, 2027',
          time: '04:00 PM - 08:30 PM',
          location: 'Goa',
          venue: 'Morjim Riviera Beachfront Pavilion',
          organizer: 'Coastal Vows & Decor',
          seatsLeft: 30,
          image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80',
          description: 'Discover the artistry behind ethereal coastal weddings: sustainable eco-decor, tropical floral logistics, and oceanfront staging.'
        },
        {
          id: 'evt-bridal-couture',
          title: 'Grand Indian Bridal Couture & Jewellery Expo',
          category: 'wedding',
          categoryLabel: 'Bridal Fashion',
          price: 999,
          date: 'Dec 16, 2026',
          time: '11:00 AM - 08:00 PM',
          location: 'Delhi NCR',
          venue: 'Taj Palace Durbar Hall',
          organizer: 'Shaadi Luxe India',
          seatsLeft: 55,
          image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
          description: 'Explore handcrafted lehengas, polki jewellery collections, and personal styling sessions with celebrity bridal designers.'
        },
        {
          id: 'evt-sangeet-choreo',
          title: 'Royal Sangeet Night & Live Choreography Preview',
          category: 'wedding',
          categoryLabel: 'Sangeet & Dance',
          price: 699,
          date: 'Dec 20, 2026',
          time: '06:00 PM - 10:00 PM',
          location: 'Mumbai',
          venue: 'Grand Hyatt Ballroom',
          organizer: 'Rhythm & Vows Studios',
          seatsLeft: 40,
          image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80',
          description: 'Experience live sangeet stage lighting, Bollywood percussion ensembles, and custom family dance choreography packages.'
        },
        {
          id: 'evt-floral-mandap',
          title: 'Botanical & Floral Mandap Decor Exhibition',
          category: 'wedding',
          categoryLabel: 'Wedding Decor',
          price: 599,
          date: 'Dec 26, 2026',
          time: '01:00 PM - 07:00 PM',
          location: 'Bengaluru',
          venue: 'JW Marriott Lawn',
          organizer: 'Petal & Aura Events',
          seatsLeft: 35,
          image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
          description: 'Walk through 12 life-sized pastel, glasshouse, and traditional marigold mandap installations with live florist consultations.'
        },
        {
          id: 'evt-wedding-feast',
          title: 'Shahi Dastarkhwan: Luxury Wedding Catering Tasting',
          category: 'wedding',
          categoryLabel: 'Wedding Catering',
          price: 1299,
          date: 'Jan 03, 2027',
          time: '07:00 PM - 10:30 PM',
          location: 'Hyderabad',
          venue: 'Falaknuma Heritage Courtyard',
          organizer: 'Nizam Royal Caterers',
          seatsLeft: 20,
          image: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80',
          description: 'Sample 40+ gourmet dishes from live chaat counters, Awadhi biryanis, artisanal mithai bars, and European dessert stations.'
        },
        {
          id: 'evt-candid-cinema',
          title: 'Wedding Cinematography & Pre-Wedding Shoot Fair',
          category: 'wedding',
          categoryLabel: 'Photography',
          price: 499,
          date: 'Jan 09, 2027',
          time: '11:00 AM - 06:00 PM',
          location: 'Mumbai',
          venue: 'Four Seasons Studio Hall',
          organizer: 'Frames of Forever',
          seatsLeft: 48,
          image: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=800&q=80',
          description: 'Meet top candid photographers, drone filmmakers, and book exclusive destination pre-wedding shoot packages.'
        },
        {
          id: 'evt-destination-palace',
          title: 'Destination Palace Wedding Planners Conclave',
          category: 'wedding',
          categoryLabel: 'Destination Wedding',
          price: 1599,
          date: 'Jan 14, 2027',
          time: '10:00 AM - 06:00 PM',
          location: 'Udaipur',
          venue: 'City Palace Darbar Lawn',
          organizer: 'Royal Knot Hospitality',
          seatsLeft: 28,
          image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80',
          description: 'End-to-end palace venue tours, guest hospitality logistics, vintage car baraat bookings, and fireworks planning.'
        },
        {
          id: 'evt-mehendi-carnival',
          title: 'Boho Mehendi & Haldi Carnival Showcase',
          category: 'wedding',
          categoryLabel: 'Pre-Wedding',
          price: 549,
          date: 'Jan 20, 2027',
          time: '12:00 PM - 05:00 PM',
          location: 'Goa',
          venue: 'W Resort Garden Pavilion',
          organizer: 'Marigold & Sunshine Co.',
          seatsLeft: 44,
          image: 'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=800&q=80',
          description: 'Organic henna artists, live folk musicians, phoolon ki holi setups, and custom wedding favor boutiques.'
        },
        {
          id: 'evt-reception-gala',
          title: 'Starlight Reception & Luxury Banquet Showcase',
          category: 'wedding',
          categoryLabel: 'Reception Gala',
          price: 1199,
          date: 'Jan 25, 2027',
          time: '07:00 PM - 11:00 PM',
          location: 'Delhi NCR',
          venue: 'The Oberoi Grand Ballroom',
          organizer: 'Velvet Evening Weddings',
          seatsLeft: 32,
          image: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=800&q=80',
          description: 'Crystal chandelier lighting, live string quartets, champagne towers, and curated reception table styling.'
        },

        // ==========================================
        // MUSIC & CONCERTS EVENTS (10)
        // ==========================================
        {
          id: 'evt-electric-sky',
          title: 'Electric Sky Arena: Live Tour ft. Neon Pulse',
          category: 'music',
          categoryLabel: 'Music Concert',
          price: 1899,
          date: 'Nov 29, 2026',
          time: '06:00 PM - Midnight',
          location: 'Mumbai',
          venue: 'Jio World Convention Grounds',
          organizer: 'Sunstorm Live Asia',
          seatsLeft: 85,
          image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80',
          description: 'A mind-bending audiovisual odyssey with laser projection mapping, 100,000 watts of bass, and international headlining DJs.'
        },
        {
          id: 'evt-indie-acoustic',
          title: 'Soul & Strings: Rooftop Sunset Sessions',
          category: 'music',
          categoryLabel: 'Indie & Jazz',
          price: 649,
          date: 'Dec 05, 2026',
          time: '05:30 PM - 09:30 PM',
          location: 'Bengaluru',
          venue: 'The Aviary Rooftop Stage',
          organizer: 'Indie Brew Collective',
          seatsLeft: 12,
          image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
          description: 'Unwind with organic pour-overs, craft brews, and soulful melodies performed by independent acoustic singer-songwriters.'
        },
        {
          id: 'evt-sufi-mehfil',
          title: 'Ruhaniyat: Live Sufi & Qawwali Night',
          category: 'music',
          categoryLabel: 'Sufi Music',
          price: 999,
          date: 'Dec 11, 2026',
          time: '07:00 PM - 10:30 PM',
          location: 'Delhi NCR',
          venue: 'Sunder Nursery Amphitheatre',
          organizer: 'Mehfil Heritage Arts',
          seatsLeft: 54,
          image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=80',
          description: 'An enchanting evening under the stars with traditional Qawwali ensembles and contemporary Sufi rock fusion.'
        },
        {
          id: 'evt-goa-sunburn-wave',
          title: 'Tidal Wave EDM Festival: Vagator Beach Edition',
          category: 'music',
          categoryLabel: 'EDM Festival',
          price: 2499,
          date: 'Dec 28, 2026',
          time: '04:00 PM - 02:00 AM',
          location: 'Goa',
          venue: 'Vagator Hilltop Arena',
          organizer: 'Bassline India',
          seatsLeft: 120,
          image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=800&q=80',
          description: 'Three massive stages of techno, progressive house, and trance with beachfront sundowners and pyrotechnics.'
        },
        {
          id: 'evt-bollywood-unplugged',
          title: 'Bollywood Unplugged: Live Symphony Orchestra',
          category: 'music',
          categoryLabel: 'Live Concert',
          price: 1299,
          date: 'Dec 15, 2026',
          time: '07:30 PM - 11:00 PM',
          location: 'Mumbai',
          venue: 'NCPA Tata Theatre',
          organizer: 'Sur & Taal Productions',
          seatsLeft: 36,
          image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80',
          description: 'Classic and modern Bollywood chartbusters reimagined with a 30-piece live orchestral symphony.'
        },
        {
          id: 'evt-rock-rebellion',
          title: 'Decibel Storm: Indian Rock & Metal Fest',
          category: 'music',
          categoryLabel: 'Rock Concert',
          price: 1150,
          date: 'Dec 19, 2026',
          time: '05:00 PM - 11:30 PM',
          location: 'Bengaluru',
          venue: 'Palace Grounds, Jayamahal',
          organizer: 'Riff Nation Live',
          seatsLeft: 70,
          image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?auto=format&fit=crop&w=800&q=80',
          description: 'Six powerhouse rock bands tearing up the stage with electrifying guitar solos, merch stalls, and craft food trucks.'
        },
        {
          id: 'evt-hiphop-cypher',
          title: 'Gully Beats: Underground Hip-Hop & Rap Arena',
          category: 'music',
          categoryLabel: 'Hip-Hop Live',
          price: 899,
          date: 'Jan 04, 2027',
          time: '06:30 PM - 11:00 PM',
          location: 'Mumbai',
          venue: 'Richardson & Cruddas Warehouse',
          organizer: 'Desi Cypher Collective',
          seatsLeft: 64,
          image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
          description: 'Live rap battles, beatboxing showcases, graffiti walls, and headline sets by India’s top hip-hop artists.'
        },
        {
          id: 'evt-classical-sitar',
          title: 'Raga Sunrise: Classical Sitar & Tabla Recital',
          category: 'music',
          categoryLabel: 'Classical Music',
          price: 499,
          date: 'Jan 10, 2027',
          time: '06:30 AM - 09:30 AM',
          location: 'Udaipur',
          venue: 'Fateh Sagar Lakefront Pavilion',
          organizer: 'Sangeet Kala Kendra',
          seatsLeft: 40,
          image: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=800&q=80',
          description: 'Serene morning ragas performed by Padma-awarded maestros overlooking the tranquil lake.'
        },
        {
          id: 'evt-jazz-velvet',
          title: 'Midnight Blue: International Jazz & Blues Night',
          category: 'music',
          categoryLabel: 'Jazz & Blues',
          price: 1399,
          date: 'Jan 16, 2027',
          time: '08:00 PM - 12:30 AM',
          location: 'Hyderabad',
          venue: 'The Piano Lounge, Jubilee Hills',
          organizer: 'Blue Note India',
          seatsLeft: 24,
          image: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?auto=format&fit=crop&w=800&q=80',
          description: 'Smooth saxophone riffs, upright bass grooves, and curated tapas in an intimate speakeasy setting.'
        },
        {
          id: 'evt-punjabi-bhangra',
          title: 'Punjabi Beats Live: Arena Tour 2027',
          category: 'music',
          categoryLabel: 'Punjabi Pop',
          price: 1599,
          date: 'Jan 22, 2027',
          time: '07:00 PM - 11:00 PM',
          location: 'Delhi NCR',
          venue: 'JLN Stadium Grounds',
          organizer: 'Desi Vibe Concerts',
          seatsLeft: 140,
          image: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=800&q=80',
          description: 'High-energy Punjabi pop hits, live dhol players, and stadium-wide singalongs.'
        },

        // ==========================================
        // BUSINESS & SUMMITS EVENTS (10)
        // ==========================================
        {
          id: 'evt-ai-summit',
          title: 'Global AI & DeepTech Frontier Conclave 2026',
          category: 'business',
          categoryLabel: 'Tech Summit',
          price: 2499,
          date: 'Dec 18, 2026',
          time: '08:30 AM - 06:00 PM',
          location: 'Hyderabad',
          venue: 'HICC Convention Center, Hall A',
          organizer: 'NextGen Silicon Forum',
          seatsLeft: 50,
          image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
          description: 'Explore generative reasoning models, neuromorphic computing, and robotics venture capital with leading research labs.'
        },
        {
          id: 'evt-founder-mixer',
          title: 'Seed-to-Scale: Founder & Angel Investor Mixer',
          category: 'business',
          categoryLabel: 'Networking',
          price: 1199,
          date: 'Jan 08, 2027',
          time: '06:00 PM - 10:00 PM',
          location: 'Bengaluru',
          venue: 'WeWork Galaxy Executive Ballroom',
          organizer: 'Catalyst Angel Syndicate',
          seatsLeft: 22,
          image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=800&q=80',
          description: 'Curated 1-on-1 speed networking between early-stage founders and leading Indian angel investors.'
        },
        {
          id: 'evt-fintech-expo',
          title: 'FinTech India 2026: UPI, Web3 & Digital Banking',
          category: 'business',
          categoryLabel: 'FinTech Summit',
          price: 1999,
          date: 'Dec 13, 2026',
          time: '09:00 AM - 05:30 PM',
          location: 'Mumbai',
          venue: 'BKC Jio World Centre',
          organizer: 'Payments Council India',
          seatsLeft: 68,
          image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
          description: 'Keynotes from banking CXOs, neo-bank founders, and regulatory leaders on the future of digital finance.'
        },
        {
          id: 'evt-saas-growth',
          title: 'SaaSify 2026: B2B Product & Growth Conference',
          category: 'business',
          categoryLabel: 'SaaS Conference',
          price: 1799,
          date: 'Dec 21, 2026',
          time: '09:30 AM - 06:00 PM',
          location: 'Bengaluru',
          venue: 'Sheraton Grand Whitefield',
          organizer: 'SaaS Builders India',
          seatsLeft: 45,
          image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80',
          description: 'Playbooks on scaling from $0 to $10M ARR, enterprise sales strategies, and product-led growth workshops.'
        },
        {
          id: 'evt-d2c-brand',
          title: 'D2C Brand Summit: E-Commerce & Retail Future',
          category: 'business',
          categoryLabel: 'E-Commerce',
          price: 1499,
          date: 'Dec 27, 2026',
          time: '10:00 AM - 06:00 PM',
          location: 'Delhi NCR',
          venue: 'Aerocity Pullman Convention Hall',
          organizer: 'Retail Founders Club',
          seatsLeft: 52,
          image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=800&q=80',
          description: 'Master performance marketing, quick-commerce logistics, and omnichannel brand building.'
        },
        {
          id: 'evt-women-leaders',
          title: 'SheLeads 2027: Women in Tech & Leadership Forum',
          category: 'business',
          categoryLabel: 'Leadership',
          price: 999,
          date: 'Jan 11, 2027',
          time: '09:00 AM - 05:00 PM',
          location: 'Bengaluru',
          venue: 'ITC Gardenia Ballroom',
          organizer: 'Women Techmakers India',
          seatsLeft: 60,
          image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80',
          description: 'Inspiring fireside chats, executive mentorship circles, and career acceleration workshops for women leaders.'
        },
        {
          id: 'evt-cyber-sec',
          title: 'CyberShield 2027: Enterprise Security & Cloud Expo',
          category: 'business',
          categoryLabel: 'Cybersecurity',
          price: 2199,
          date: 'Jan 14, 2027',
          time: '09:00 AM - 05:30 PM',
          location: 'Hyderabad',
          venue: 'Novotel HICC',
          organizer: 'InfoSec Alliance',
          seatsLeft: 39,
          image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
          description: 'Live threat-hunting demos, Zero Trust architecture panels, and CISO roundtables.'
        },
        {
          id: 'evt-green-esg',
          title: 'CleanTech & Sustainability Business Summit',
          category: 'business',
          categoryLabel: 'CleanTech',
          price: 1599,
          date: 'Jan 19, 2027',
          time: '09:30 AM - 05:00 PM',
          location: 'Mumbai',
          venue: 'Taj Lands End Conference Hall',
          organizer: 'Green Future Council',
          seatsLeft: 48,
          image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
          description: 'EV infrastructure, solar microgrids, carbon credits, and ESG investing for modern enterprises.'
        },
        {
          id: 'evt-digital-mktg',
          title: 'GrowthHackers Live: Digital Marketing & AI Tools',
          category: 'business',
          categoryLabel: 'Marketing',
          price: 899,
          date: 'Jan 23, 2027',
          time: '10:00 AM - 05:00 PM',
          location: 'Delhi NCR',
          venue: 'Le Meridien Convention Room',
          organizer: 'MarTech India',
          seatsLeft: 75,
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
          description: 'Hands-on workshops on SEO, creator economy campaigns, and AI-driven ad automation.'
        },
        {
          id: 'evt-real-estate',
          title: 'PropTech & Smart City Investors Conclave',
          category: 'business',
          categoryLabel: 'Real Estate',
          price: 1899,
          date: 'Jan 28, 2027',
          time: '10:00 AM - 06:00 PM',
          location: 'Goa',
          venue: 'Grand Hyatt Bambolim',
          organizer: 'Urban Infra Forum',
          seatsLeft: 30,
          image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
          description: 'Explore smart-city investments, luxury hospitality projects, and fractional real estate platforms.'
        },

        // ==========================================
        // BIRTHDAY & PRIVATE EVENTS (10)
        // ==========================================
        {
          id: 'evt-fensi-22',
          title: "Fensi's 22nd Golden Glow Birthday Bash",
          category: 'birthday',
          categoryLabel: 'Birthday Special',
          price: 999,
          date: 'Nov 18, 2026',
          time: '07:30 PM - 01:00 AM',
          location: 'Bengaluru',
          venue: 'Skyline Glasshouse & Rooftop Lounge, Indiranagar',
          organizer: 'Curated by Friends of Fensi',
          seatsLeft: 18,
          image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80',
          description: 'A dazzling 22nd milestone celebration for our dear Fensi! Featuring bespoke floral pastel installations, nitrogen cocktail counter, live DJ, and 3-tier red velvet cake.'
        },
        {
          id: 'evt-neon-arcade',
          title: 'Retro-Wave Neon 90s Arcade Private Party',
          category: 'birthday',
          categoryLabel: 'Private Celebration',
          price: 850,
          date: 'Dec 22, 2026',
          time: '08:00 PM - 02:00 AM',
          location: 'Mumbai',
          venue: 'CyberZone Speakeasy & Retro Arena',
          organizer: 'RetroVibe Collective',
          seatsLeft: 14,
          image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
          description: 'Step into an 80s/90s neon playground: unlimited pinball, Mario Kart tournaments, glow cocktails, and synthwave DJ sets.'
        },
        {
          id: 'evt-yacht-bday',
          title: 'Sunset Luxury Yacht Birthday Cruise',
          category: 'birthday',
          categoryLabel: 'Luxury Birthday',
          price: 2999,
          date: 'Dec 06, 2026',
          time: '04:30 PM - 08:30 PM',
          location: 'Goa',
          venue: 'Mandovi Marina Private Pier',
          organizer: 'Blue Horizon Charters',
          seatsLeft: 16,
          image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
          description: 'Celebrate your special day aboard a private luxury yacht with champagne, gourmet tapas, and ocean sunset views.'
        },
        {
          id: 'evt-poolside-cabana',
          title: 'Tropical Poolside Cabana & Mocktail Bash',
          category: 'birthday',
          categoryLabel: 'Pool Party',
          price: 1199,
          date: 'Dec 14, 2026',
          time: '03:00 PM - 09:00 PM',
          location: 'Bengaluru',
          venue: 'The Ritz-Carlton Pool Deck',
          organizer: 'Splash & Sparkle Events',
          seatsLeft: 25,
          image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80',
          description: 'Floating balloon decor, tropical mocktail bar, live percussionist, and custom poolside cabanas for unforgettable birthdays.'
        },
        {
          id: 'evt-rooftop-cinema',
          title: 'Under-the-Stars Private Rooftop Cinema Party',
          category: 'birthday',
          categoryLabel: 'Private Screening',
          price: 749,
          date: 'Dec 19, 2026',
          time: '07:00 PM - 11:00 PM',
          location: 'Delhi NCR',
          venue: 'Hauz Khas Terrace Lounge',
          organizer: 'Starlight Screenings',
          seatsLeft: 20,
          image: 'https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=800&q=80',
          description: 'Cozy beanbags, fairy lights, gourmet popcorn bar, and a private screening of your favorite movie with cake cutting.'
        },
        {
          id: 'evt-masquerade-night',
          title: 'Midnight Velvet Masquerade Birthday Ball',
          category: 'birthday',
          categoryLabel: 'Theme Party',
          price: 1499,
          date: 'Dec 26, 2026',
          time: '08:30 PM - 01:30 AM',
          location: 'Mumbai',
          venue: 'St. Regis Penthouse Lounge',
          organizer: 'Velvet Noir Soirées',
          seatsLeft: 22,
          image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
          description: 'Glamorous black-and-gold masquerade theme with custom masks, live saxophonist, and 360-degree glam photo booth.'
        },
        {
          id: 'evt-glamping-bonfire',
          title: 'Boho Glamping & Bonfire Birthday Retreat',
          category: 'birthday',
          categoryLabel: 'Outdoor Party',
          price: 1699,
          date: 'Jan 02, 2027',
          time: '05:00 PM - 11:30 PM',
          location: 'Udaipur',
          venue: 'Aravalli Hills Luxury Camp',
          organizer: 'Campfire Celebrations',
          seatsLeft: 15,
          image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80',
          description: 'Luxury teepee tents, live acoustic guitar around a bonfire, BBQ grill, and lantern release at midnight.'
        },
        {
          id: 'evt-karaoke-lounge',
          title: 'VIP Karaoke & Pizza Lounge Birthday Night',
          category: 'birthday',
          categoryLabel: 'Fun Party',
          price: 599,
          date: 'Jan 07, 2027',
          time: '07:00 PM - 11:30 PM',
          location: 'Hyderabad',
          venue: 'SingAlong Studio, Banjara Hills',
          organizer: 'MicDrop Parties',
          seatsLeft: 30,
          image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
          description: 'Private soundproof karaoke suite, wood-fired artisanal pizzas, neon photo props, and custom birthday playlist.'
        },
        {
          id: 'evt-garden-brunch',
          title: 'Pastel Garden High-Tea & Cake Tasting Party',
          category: 'birthday',
          categoryLabel: 'Daytime Soirée',
          price: 899,
          date: 'Jan 13, 2027',
          time: '11:30 AM - 03:30 PM',
          location: 'Bengaluru',
          venue: 'Botanica Conservatory Cafe',
          organizer: 'Bloom & Whisk Events',
          seatsLeft: 24,
          image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80',
          description: 'Aesthetic pastel floral tablescape, macaron towers, DIY cupcake decorating, and Polaroid guestbook.'
        },
        {
          id: 'evt-bowling-bash',
          title: 'Strike & Glow: Cosmic Bowling Birthday Bash',
          category: 'birthday',
          categoryLabel: 'Activity Party',
          price: 699,
          date: 'Jan 21, 2027',
          time: '06:00 PM - 10:00 PM',
          location: 'Delhi NCR',
          venue: 'Smaaash Arena, CyberHub',
          organizer: 'PlayZone Celebrations',
          seatsLeft: 35,
          image: 'https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?auto=format&fit=crop&w=800&q=80',
          description: 'Glow-in-the-dark bowling lanes, VR gaming passes, gourmet sliders, and dedicated party host.'
        }
      ];

      // 2. Application State
      let state = {
        events: [],
        currentView: 'home',
        categoryFilter: 'all',
        searchTerm: '',
        locationFilter: 'all',
        sortOrder: 'popular',
        currentUser: null,
        activeBookingEvent: null,
        ticketQty: 1,
        discountApplied: false,
        paymentMethod: 'upi',
        bookings: [],
        pendingConfirmAction: null
      };

      // 3. Initialization (Starts Signed-Out by default so Limelight Sign In button shines immediately)
      function init() {
        state.events = [...defaultEvents];

        try {
          const storedUser = localStorage.getItem('ee_limelight_user');
          if (storedUser) {
            state.currentUser = JSON.parse(storedUser);
          } else {
            state.currentUser = null;
          }
        } catch (e) {
          state.currentUser = null;
        }

        try {
          const storedBookings = localStorage.getItem('ee_bookings');
          if (storedBookings) {
            state.bookings = JSON.parse(storedBookings);
          } else {
            state.bookings = getSeedBookings();
            saveBookingsToStorage();
          }
        } catch (e) {
          state.bookings = getSeedBookings();
        }

        renderUserNav();
        renderAllGrids();
        renderBookingsDashboard();
      }

      function getSeedBookings() {
        return [
          {
            bookingId: 'EE-2026-9421',
            eventId: 'evt-fensi-22',
            eventTitle: "Fensi's 22nd Golden Glow Birthday Bash",
            eventDate: 'Nov 18, 2026',
            eventVenue: 'Skyline Glasshouse, Indiranagar',
            eventImage: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80',
            quantity: 2,
            totalAmount: 2407,
            attendeeName: 'Fensi Patel',
            attendeeEmail: 'fensi.patel@college.edu',
            status: 'Confirmed',
            bookedAt: '2026-10-20'
          }
        ];
      }

      // 4. Navigation & View Controller
      function navigate(viewName) {
        state.currentView = viewName;

        document.querySelectorAll('.nav-link').forEach(link => {
          link.classList.toggle('active', link.getAttribute('data-view') === viewName);
        });

        document.querySelectorAll('.module-view').forEach(view => {
          view.classList.remove('active-view');
        });

        const targetView = document.getElementById(`view-${viewName}`);
        if (targetView) {
          targetView.classList.add('active-view');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        if (viewName === 'bookings') {
          renderBookingsDashboard();
        } else {
          renderAllGrids();
        }
      }

      function toggleMobileMenu() {
        const drawer = document.getElementById('mobile-drawer');
        drawer.style.display = (drawer.style.display === 'none' || !drawer.style.display) ? 'block' : 'none';
      }

      // 5. Card Rendering Helpers
      function createEventCardHTML(evt) {
        return `
          <div class="event-card">
            <div class="card-image-wrap">
              <img src="${evt.image}" alt="${evt.title}" loading="lazy" onerror="this.src='https://placehold.co/800x450/1e293b/cbd5e1?text=Event+Preview'">
              <span class="card-category-badge">${evt.categoryLabel}</span>
              <span class="card-price-badge">₹${evt.price.toLocaleString('en-IN')}</span>
            </div>
            <div class="card-content">
              <div class="card-date-time">
                <span><i class="fa-regular fa-calendar"></i> ${evt.date}</span>
                <span>•</span>
                <span><i class="fa-regular fa-clock"></i> ${evt.time.split(' - ')[0]}</span>
              </div>
              <h3 class="card-title">${evt.title}</h3>
              <p class="card-desc">${evt.description}</p>
              
              <div class="card-meta">
                <span><i class="fa-solid fa-location-dot"></i> ${evt.location}</span>
                <span><i class="fa-solid fa-chair"></i> ${evt.seatsLeft} left</span>
              </div>

              <div class="card-actions">
                <button class="btn btn-outline btn-sm" onclick="app.openEventById('${evt.id}')">
                  <i class="fa-solid fa-eye"></i> Details
                </button>
                <button class="btn btn-primary btn-sm" onclick="app.openBookingModal('${evt.id}')">
                  <i class="fa-solid fa-ticket"></i> Book Now
                </button>
              </div>
            </div>
          </div>
        `;
      }

      function renderAllGrids() {
        const homeGrid = document.getElementById('main-events-grid');
        if (homeGrid) {
          let list = [...state.events];

          if (state.categoryFilter !== 'all') {
            list = list.filter(e => e.category === state.categoryFilter);
          }

          if (state.searchTerm.trim() !== '') {
            const q = state.searchTerm.toLowerCase();
            list = list.filter(e =>
              e.title.toLowerCase().includes(q) ||
              e.description.toLowerCase().includes(q) ||
              e.venue.toLowerCase().includes(q) ||
              e.organizer.toLowerCase().includes(q) ||
              e.location.toLowerCase().includes(q)
            );
          }

          if (state.locationFilter !== 'all') {
            list = list.filter(e => e.location === state.locationFilter);
          }

          if (state.sortOrder === 'price-low') {
            list.sort((a, b) => a.price - b.price);
          } else if (state.sortOrder === 'price-high') {
            list.sort((a, b) => b.price - a.price);
          } else if (state.sortOrder === 'date') {
            list.sort((a, b) => new Date(a.date) - new Date(b.date));
          }

          const countBadge = document.getElementById('events-count-badge');
          if (countBadge) {
            countBadge.innerText = `Showing ${list.length} events found`;
          }

          if (list.length === 0) {
            homeGrid.innerHTML = `
              <div class="empty-state" style="grid-column: 1 / -1;">
                <i class="fa-solid fa-compass"></i>
                <h3>No events match your criteria</h3>
                <p>Try resetting filters or searching with different terms.</p>
                <button class="btn btn-primary btn-sm" style="margin-top:1rem;" onclick="app.resetFilters()">Clear Filters</button>
              </div>
            `;
          } else {
            homeGrid.innerHTML = list.map(evt => createEventCardHTML(evt)).join('');
          }
        }

        renderModuleCategory('college-events-grid', 'college');
        renderModuleCategory('wedding-events-grid', 'wedding');
        renderModuleCategory('music-events-grid', 'music');
        renderModuleCategory('business-events-grid', 'business');
        renderModuleCategory('birthday-events-grid', 'birthday');
      }

      function renderModuleCategory(elementId, category) {
        const el = document.getElementById(elementId);
        if (!el) return;
        const items = state.events.filter(e => e.category === category);
        el.innerHTML = items.map(evt => createEventCardHTML(evt)).join('');
      }

      // 6. Filter & Search Handlers
      function handleFilterChange() {
        const searchInput = document.getElementById('home-search-input');
        const locSelect = document.getElementById('home-location-filter');
        const sortSelect = document.getElementById('home-sort-filter');

        state.searchTerm = searchInput ? searchInput.value : '';
        state.locationFilter = locSelect ? locSelect.value : 'all';
        state.sortOrder = sortSelect ? sortSelect.value : 'popular';

        renderAllGrids();
      }

      function setCategoryFilter(cat, element) {
        state.categoryFilter = cat;
        document.querySelectorAll('.category-pill').forEach(pill => pill.classList.remove('active'));
        if (element) element.classList.add('active');
        renderAllGrids();
      }

      function resetFilters() {
        state.searchTerm = '';
        state.categoryFilter = 'all';
        state.locationFilter = 'all';
        state.sortOrder = 'popular';

        const sInp = document.getElementById('home-search-input');
        if (sInp) sInp.value = '';
        const locSel = document.getElementById('home-location-filter');
        if (locSel) locSel.value = 'all';
        const sortSel = document.getElementById('home-sort-filter');
        if (sortSel) sortSel.value = 'popular';

        document.querySelectorAll('.category-pill').forEach((pill, idx) => {
          pill.classList.toggle('active', idx === 0);
        });

        renderAllGrids();
        showToast('Filters cleared to default.', 'info');
      }

      // 7. Modals: Open & Close Helpers
      function openModal(modalId) {
        const m = document.getElementById(modalId);
        if (m) m.classList.add('active');
      }

      function closeModal(modalId) {
        const m = document.getElementById(modalId);
        if (m) m.classList.remove('active');
      }

      // 8. Event Details Modal View
      function openEventById(eventId) {
        const evt = state.events.find(e => e.id === eventId);
        if (!evt) return;

        state.activeBookingEvent = evt;

        document.getElementById('modal-event-img').src = evt.image;
        document.getElementById('modal-event-title').innerText = evt.title;
        document.getElementById('modal-event-category').innerText = evt.categoryLabel;
        document.getElementById('modal-event-price').innerText = `₹${evt.price.toLocaleString('en-IN')} per ticket`;
        document.getElementById('modal-event-desc').innerText = evt.description;
        document.getElementById('modal-event-date').innerText = evt.date;
        document.getElementById('modal-event-time').innerText = evt.time;
        document.getElementById('modal-event-venue').innerText = `${evt.venue}, ${evt.location}`;
        document.getElementById('modal-event-organizer').innerText = evt.organizer;
        document.getElementById('modal-event-seats').innerText = `${evt.seatsLeft} Passes Remaining`;

        openModal('event-details-modal');
      }

      function initiateBookingFromDetails() {
        closeModal('event-details-modal');
        if (state.activeBookingEvent) {
          openBookingModal(state.activeBookingEvent.id);
        }
      }

      // 9. Booking Flow & Pricing Calculations
      function openBookingModal(eventId) {
        const evt = state.events.find(e => e.id === eventId);
        if (!evt) return;

        state.activeBookingEvent = evt;
        state.ticketQty = 1;
        state.discountApplied = false;

        document.getElementById('booking-modal-subtitle').innerText = `${evt.title} • ${evt.date}`;
        document.getElementById('booking-ticket-unit-price').innerText = `₹${evt.price.toLocaleString('en-IN')} per pass`;
        document.getElementById('booking-qty-display').innerText = '1';

        if (state.currentUser) {
          document.getElementById('bk-name').value = state.currentUser.name || '';
          document.getElementById('bk-email').value = state.currentUser.email || '';
          document.getElementById('bk-phone').value = state.currentUser.phone || '';
          document.getElementById('bk-org').value = state.currentUser.college || '';
        }

        const promoInput = document.getElementById('promo-code-input');
        if (promoInput) promoInput.value = '';
        const promoMsg = document.getElementById('promo-status-msg');
        if (promoMsg) {
          promoMsg.innerText = '';
          promoMsg.style.display = 'none';
        }

        recalculateBookingPrice();
        openModal('booking-modal');
      }

      function updateTicketQty(delta) {
        let newQty = state.ticketQty + delta;
        if (newQty < 1) newQty = 1;
        if (state.activeBookingEvent && newQty > state.activeBookingEvent.seatsLeft) {
          showToast(`Only ${state.activeBookingEvent.seatsLeft} tickets are available!`, 'error');
          return;
        }
        state.ticketQty = newQty;
        document.getElementById('booking-qty-display').innerText = state.ticketQty;
        recalculateBookingPrice();
      }

      function applyPromoCode() {
        const input = document.getElementById('promo-code-input');
        const msg = document.getElementById('promo-status-msg');
        if (!input || !msg) return;

        const val = input.value.trim().toUpperCase();
        if (val === 'COLLEGE20' || val === 'FENSI22') {
          state.discountApplied = true;
          msg.innerText = 'Awesome! 20% discount coupon applied successfully!';
          msg.style.color = 'var(--success)';
          msg.style.display = 'block';
          showToast('Coupon verified: 20% Off!', 'success');
        } else {
          state.discountApplied = false;
          msg.innerText = 'Invalid coupon code. Try COLLEGE20 or FENSI22.';
          msg.style.color = 'var(--danger)';
          msg.style.display = 'block';
        }
        recalculateBookingPrice();
      }

      function recalculateBookingPrice() {
        if (!state.activeBookingEvent) return;

        const baseRate = state.activeBookingEvent.price;
        const qty = state.ticketQty;
        const subtotal = baseRate * qty;
        const discount = state.discountApplied ? Math.round(subtotal * 0.20) : 0;
        const discountedSubtotal = subtotal - discount;
        const taxes = Math.round(discountedSubtotal * 0.18);
        const convenienceFee = 49;
        const grandTotal = discountedSubtotal + taxes + convenienceFee;

        document.getElementById('calc-qty').innerText = qty;
        document.getElementById('calc-base-subtotal').innerText = `₹${subtotal.toLocaleString('en-IN')}`;

        const discRow = document.getElementById('discount-row');
        if (state.discountApplied) {
          discRow.style.display = 'flex';
          document.getElementById('calc-discount').innerText = `-₹${discount.toLocaleString('en-IN')}`;
        } else {
          discRow.style.display = 'none';
        }

        document.getElementById('calc-taxes').innerText = `₹${taxes.toLocaleString('en-IN')}`;
        document.getElementById('calc-grand-total').innerText = `₹${grandTotal.toLocaleString('en-IN')}`;
      }

      function selectPaymentMethod(elem, method) {
        state.paymentMethod = method;
        document.querySelectorAll('.pay-method-card').forEach(c => c.classList.remove('active'));
        elem.classList.add('active');

        const inputContainer = document.getElementById('payment-input-container');
        if (method === 'upi') {
          inputContainer.innerHTML = `<input type="text" class="form-control" id="pay-upi-id" placeholder="Enter UPI ID (e.g. fensi@okhdfcbank)" required value="demo.fensi@okaxis">`;
        } else if (method === 'card') {
          inputContainer.innerHTML = `
            <div class="form-row">
              <input type="text" class="form-control" placeholder="Card Number (4444 ...)" value="4532 8921 7843 1122" required>
              <input type="text" class="form-control" placeholder="MM/YY & CVV" value="08/29 - 881" required>
            </div>
          `;
        } else {
          inputContainer.innerHTML = `
            <select class="form-control" required>
              <option>HDFC Bank NetBanking</option>
              <option>ICICI Bank Retail</option>
              <option>State Bank of India</option>
              <option>Axis Bank Direct</option>
            </select>
          `;
        }
      }

      // 10. Process Payment & Generate Unique Ticket
      function processCheckout(e) {
        e.preventDefault();

        const btn = document.getElementById('pay-submit-btn');
        btn.disabled = true;
        btn.innerHTML = `<span class="spinner"></span> <span>Verifying Secure Payment Channel...</span>`;

        setTimeout(() => {
          btn.disabled = false;
          btn.innerHTML = `<span>Authorize & Confirm Booking</span>`;

          const randomSuffix = Math.floor(1000 + Math.random() * 9000);
          const bookingId = `EE-2026-${randomSuffix}`;

          const name = document.getElementById('bk-name').value;
          const email = document.getElementById('bk-email').value;

          const baseRate = state.activeBookingEvent.price;
          const subtotal = baseRate * state.ticketQty;
          const discount = state.discountApplied ? Math.round(subtotal * 0.20) : 0;
          const taxes = Math.round((subtotal - discount) * 0.18);
          const finalTotal = (subtotal - discount) + taxes + 49;

          state.activeBookingEvent.seatsLeft = Math.max(0, state.activeBookingEvent.seatsLeft - state.ticketQty);

          const newBooking = {
            bookingId: bookingId,
            eventId: state.activeBookingEvent.id,
            eventTitle: state.activeBookingEvent.title,
            eventDate: state.activeBookingEvent.date,
            eventVenue: state.activeBookingEvent.venue,
            eventImage: state.activeBookingEvent.image,
            quantity: state.ticketQty,
            totalAmount: finalTotal,
            attendeeName: name,
            attendeeEmail: email,
            status: 'Confirmed',
            bookedAt: new Date().toISOString().split('T')[0]
          };

          state.bookings.unshift(newBooking);
          saveBookingsToStorage();

          closeModal('booking-modal');
          displayConfirmationPass(newBooking);
          renderAllGrids();
          showToast(`Success! Booking ID ${bookingId} generated!`, 'success');
        }, 1000);
      }

      function displayConfirmationPass(booking) {
        document.getElementById('ticket-pass-id').innerText = booking.bookingId;
        document.getElementById('ticket-pass-event-title').innerText = booking.eventTitle;
        document.getElementById('ticket-pass-attendee').innerText = booking.attendeeName;
        document.getElementById('ticket-pass-date').innerText = booking.eventDate;
        document.getElementById('ticket-pass-qty-paid').innerText = `${booking.quantity} Pass(es) (₹${booking.totalAmount.toLocaleString('en-IN')})`;

        openModal('confirmation-modal');
      }

      // 11. My Bookings Module & Custom Confirmation
      function renderBookingsDashboard() {
        const container = document.getElementById('bookings-container');
        if (!container) return;

        if (state.bookings.length === 0) {
          container.innerHTML = `
            <div class="empty-state">
              <i class="fa-regular fa-calendar-xmark"></i>
              <h3>No Booked Passes Yet</h3>
              <p>Explore our events catalog and reserve your first pass now.</p>
              <button class="btn btn-primary btn-sm" style="margin-top:1rem;" onclick="app.navigate('home')">Browse Events</button>
            </div>
          `;
          return;
        }

        container.innerHTML = state.bookings.map(bk => `
          <div class="booking-card">
            <img src="${bk.eventImage}" alt="${bk.eventTitle}" class="booking-thumb" onerror="this.src='https://placehold.co/100x100/1e293b/cbd5e1?text=Pass'">
            <div>
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:0.4rem; flex-wrap:wrap;">
                <span class="booking-status ${bk.status === 'Confirmed' ? 'status-confirmed' : 'status-cancelled'}">
                  ${bk.status}
                </span>
                <span style="font-family:var(--font-heading); font-size:0.85rem; color:var(--text-muted);">${bk.bookingId}</span>
              </div>
              <h3 style="font-family:var(--font-heading); font-size:1.15rem; color:#fff; margin-bottom:0.2rem;">${bk.eventTitle}</h3>
              <p style="font-size:0.85rem; color:var(--text-muted);">
                <i class="fa-regular fa-calendar"></i> ${bk.eventDate} • <i class="fa-solid fa-location-dot"></i> ${bk.eventVenue}
              </p>
              <p style="font-size:0.85rem; color:#cbd5e1; margin-top:0.3rem;">
                <strong>Attendee:</strong> ${bk.attendeeName} (${bk.quantity} Ticket${bk.quantity > 1 ? 's' : ''}) • <strong>Total:</strong> ₹${bk.totalAmount.toLocaleString('en-IN')}
              </p>
            </div>
            <div>
              ${bk.status === 'Confirmed' ? `
                <button class="btn btn-danger btn-sm" onclick="app.requestCancelBooking('${bk.bookingId}')">
                  <i class="fa-solid fa-ban"></i> Cancel Booking
                </button>
              ` : `
                <span style="font-size:0.82rem; color:var(--text-subtle);">Pass Cancelled</span>
              `}
            </div>
          </div>
        `).join('');
      }

      function requestCancelBooking(bookingId) {
        const item = state.bookings.find(b => b.bookingId === bookingId);
        if (!item) return;

        document.getElementById('confirm-modal-title').innerText = 'Cancel Booking?';
        document.getElementById('confirm-modal-message').innerText = `Cancel booking ${bookingId} for "${item.eventTitle}"? A simulated refund of ₹${item.totalAmount.toLocaleString('en-IN')} will be scheduled.`;
        state.pendingConfirmAction = () => {
          item.status = 'Cancelled';
          saveBookingsToStorage();
          renderBookingsDashboard();
          showToast(`Booking ${bookingId} cancelled successfully.`, 'info');
        };
        openModal('action-confirm-modal');
      }

      function requestResetDemoBookings() {
        document.getElementById('confirm-modal-title').innerText = 'Reset Demo Bookings?';
        document.getElementById('confirm-modal-message').innerText = 'This will restore your bookings list to the default sample booking.';
        state.pendingConfirmAction = () => {
          state.bookings = getSeedBookings();
          saveBookingsToStorage();
          renderBookingsDashboard();
          showToast('Bookings reset to default.', 'info');
        };
        openModal('action-confirm-modal');
      }

      function executePendingConfirm() {
        if (typeof state.pendingConfirmAction === 'function') {
          state.pendingConfirmAction();
          state.pendingConfirmAction = null;
        }
        closeModal('action-confirm-modal');
      }

      function saveBookingsToStorage() {
        try {
          localStorage.setItem('ee_bookings', JSON.stringify(state.bookings));
        } catch (e) {}
      }

      // 12. HEAVY LIMELIGHT GOOGLE-STYLE AUTH & PROFILE
      function renderUserNav() {
        const container = document.getElementById('nav-user-container');
        if (!container) return;

        if (state.currentUser) {
          const initials = state.currentUser.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
          container.innerHTML = `
            <div class="user-pill" onclick="app.openProfileModal()">
              <div class="user-avatar">${initials}</div>
              <span style="font-size:0.88rem; font-weight:600; color:#fff;">${state.currentUser.name.split(' ')[0]}</span>
              <i class="fa-solid fa-angle-down" style="font-size:0.75rem; color:var(--lime-bright);"></i>
            </div>
          `;
        } else {
          container.innerHTML = `
            <button class="btn btn-limelight-nav" onclick="app.openAuthModal('login')">
              <i class="fa-solid fa-sparkles"></i> Sign In
            </button>
          `;
        }
      }

      function setAuthLoading(isLoading) {
        const track = document.getElementById('google-progress-track');
        if (track) track.classList.toggle('loading', isLoading);
      }

      function openAuthModal(mode = 'login') {
        setAuthLoading(false);
        switchAuthTab(mode);
        openModal('auth-modal');
      }

      function switchAuthTab(tab) {
        const stepLogin = document.getElementById('auth-step-login');
        const stepGoogle = document.getElementById('auth-step-google');
        const stepReg = document.getElementById('auth-step-register');
        const heading = document.getElementById('auth-heading');
        const sub = document.getElementById('auth-subheading');

        stepLogin.style.display = 'none';
        stepGoogle.style.display = 'none';
        stepReg.style.display = 'none';

        if (tab === 'login') {
          stepLogin.style.display = 'block';
          heading.innerText = 'Sign in';
          sub.innerHTML = 'to continue to <strong>Events Ease</strong>';
        } else if (tab === 'google') {
          stepGoogle.style.display = 'block';
          heading.innerText = 'Choose an account';
          sub.innerHTML = 'to continue to <strong>Events Ease</strong>';
        } else {
          stepReg.style.display = 'block';
          heading.innerText = 'Create account';
          sub.innerHTML = 'Join <strong>Events Ease</strong> in seconds';
        }
      }

      function openGoogleAccountChooser() {
        switchAuthTab('google');
      }

      function selectGoogleAccount(name, email, phone, college) {
        setAuthLoading(true);
        setTimeout(() => {
          state.currentUser = { name, email, phone, college };
          try { localStorage.setItem('ee_limelight_user', JSON.stringify(state.currentUser)); } catch (err) {}
          setAuthLoading(false);
          renderUserNav();
          closeModal('auth-modal');
          showToast(`Signed in with Google as ${name}!`, 'success');
        }, 850);
      }

      function useAnotherAccount() {
        switchAuthTab('login');
        const emailEl = document.getElementById('login-email');
        if (emailEl) {
          emailEl.value = '';
          emailEl.focus();
        }
      }

      function togglePasswordVisibility(inputId, btn) {
        const inp = document.getElementById(inputId);
        if (!inp) return;
        const isPass = inp.type === 'password';
        inp.type = isPass ? 'text' : 'password';
        const icon = btn.querySelector('i');
        if (icon) {
          icon.className = isPass ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye';
        }
      }

      function handleForgotPassword() {
        showToast('Password reset link sent to your registered email (Demo).', 'info');
      }

      function handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById('login-email').value.trim();
        setAuthLoading(true);

        setTimeout(() => {
          const derivedName = email.toLowerCase().includes('fensi')
            ? 'Fensi Patel'
            : email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

          state.currentUser = {
            name: derivedName || 'Campus Student',
            email: email,
            phone: '+91 98765 43210',
            college: 'RB Institute of Management Studies'
          };
          try { localStorage.setItem('ee_limelight_user', JSON.stringify(state.currentUser)); } catch (err) {}
          setAuthLoading(false);
          renderUserNav();
          closeModal('auth-modal');
          showToast(`Welcome back, ${state.currentUser.name}!`, 'success');
        }, 800);
      }

      function handleRegister(e) {
        e.preventDefault();
        const name = document.getElementById('reg-name').value.trim();
        const email = document.getElementById('reg-email').value.trim();
        const college = document.getElementById('reg-college').value.trim() || 'RB Institute of Management Studies';
        setAuthLoading(true);

        setTimeout(() => {
          state.currentUser = {
            name: name,
            email: email,
            phone: '+91 91234 56789',
            college: college
          };
          try { localStorage.setItem('ee_limelight_user', JSON.stringify(state.currentUser)); } catch (err) {}
          setAuthLoading(false);
          renderUserNav();
          closeModal('auth-modal');
          showToast(`Welcome to Events Ease, ${name}!`, 'success');
        }, 850);
      }

      function openProfileModal() {
        if (!state.currentUser) {
          openAuthModal('login');
          return;
        }
        document.getElementById('prof-name').value = state.currentUser.name || '';
        document.getElementById('prof-email').value = state.currentUser.email || '';
        document.getElementById('prof-phone').value = state.currentUser.phone || '';
        document.getElementById('prof-campus').value = state.currentUser.college || '';
        openModal('profile-modal');
      }

      function handleProfileSave(e) {
        e.preventDefault();
        state.currentUser.name = document.getElementById('prof-name').value;
        state.currentUser.email = document.getElementById('prof-email').value;
        state.currentUser.phone = document.getElementById('prof-phone').value;
        state.currentUser.college = document.getElementById('prof-campus').value;

        try { localStorage.setItem('ee_limelight_user', JSON.stringify(state.currentUser)); } catch (err) {}
        renderUserNav();
        closeModal('profile-modal');
        showToast('Profile updated successfully!', 'success');
      }

      function handleLogout() {
        state.currentUser = null;
        try { localStorage.removeItem('ee_limelight_user'); } catch (err) {}
        renderUserNav();
        closeModal('profile-modal');
        showToast('Signed out. Click Sign In anytime!', 'info');
      }

      // 13. Contact & FAQs
      function handleContactSubmit(e) {
        e.preventDefault();
        const name = document.getElementById('contact-name').value;
        showToast(`Thank you ${name}! Your inquiry has been logged.`, 'success');
        document.getElementById('contact-form').reset();
      }

      function toggleFaq(element) {
        element.classList.toggle('active');
      }

      // 14. Toast Notification Manager
      function showToast(msg, type = 'success') {
        const toast = document.getElementById('toast');
        const icon = document.getElementById('toast-icon');
        const text = document.getElementById('toast-msg');

        text.innerText = msg;
        if (type === 'error') {
          icon.className = 'fa-solid fa-circle-exclamation';
          icon.style.color = 'var(--danger)';
        } else if (type === 'info') {
          icon.className = 'fa-solid fa-circle-info';
          icon.style.color = 'var(--secondary)';
        } else {
          icon.className = 'fa-solid fa-circle-check';
          icon.style.color = 'var(--lime-core)';
        }

        toast.classList.add('show');
        setTimeout(() => {
          toast.classList.remove('show');
        }, 3200);
      }

      // Public API
      return {
        init,
        navigate,
        toggleMobileMenu,
        handleFilterChange,
        setCategoryFilter,
        resetFilters,
        openEventById,
        initiateBookingFromDetails,
        openBookingModal,
        updateTicketQty,
        applyPromoCode,
        selectPaymentMethod,
        processCheckout,
        requestCancelBooking,
        requestResetDemoBookings,
        executePendingConfirm,
        openAuthModal,
        switchAuthTab,
        openGoogleAccountChooser,
        selectGoogleAccount,
        useAnotherAccount,
        togglePasswordVisibility,
        handleForgotPassword,
        handleLogin,
        handleRegister,
        openProfileModal,
        handleProfileSave,
        handleLogout,
        handleContactSubmit,
        toggleFaq,
        closeModal
      };
    })();

    // Initialize once DOM is ready
    window.addEventListener('DOMContentLoaded', app.init);
