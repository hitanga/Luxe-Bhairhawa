import { Room, AmenityDetail, Review, Attraction } from './types';

export const ROOMS_DATA: Room[] = [
  {
    id: 'standard-suite',
    name: 'Standard Suite',
    tagline: 'Modern Elegance for Solo or Business Travelers',
    startingPrice: 45,
    description: 'The essential luxury for the solo voyager or the efficient business traveler. Featuring high-grade Egyptian cotton linen, responsive climate control, fully integrated business desk space, high-speed premium fiber internet, and rain-force showers.',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLv_oULFvUdcyMeijAKE1NZOQfnXpL9lfpf7ipXBRbz0x3KOM27juCN8z5foNXHQlG9ph6CS05W1ZC5pKD8w9KM4JJRN3bFgm_dln4fmTSCdarRE4Wn8J2OMh8YvLwusI08ZYVUlHru4V3Kh3rdzLSq-pxY4i-Y5SdnxevuRTWTQGDbquW5RMsHTrCP4-0u8s0DuPtWOlnMHCqtKElHQVOK4GAKx_gQaS3jDeQApZ3kYea95iG0uYj1Yd2M',
    gallery: [
      'https://lh3.googleusercontent.com/aida/AP1WRLv_oULFvUdcyMeijAKE1NZOQfnXpL9lfpf7ipXBRbz0x3KOM27juCN8z5foNXHQlG9ph6CS05W1ZC5pKD8w9KM4JJRN3bFgm_dln4fmTSCdarRE4Wn8J2OMh8YvLwusI08ZYVUlHru4V3Kh3rdzLSq-pxY4i-Y5SdnxevuRTWTQGDbquW5RMsHTrCP4-0u8s0DuPtWOlnMHCqtKElHQVOK4GAKx_gQaS3jDeQApZ3kYea95iG0uYj1Yd2M',
      'https://lh3.googleusercontent.com/aida/AP1WRLtelbs0p-rEKvpIk7Huu7TsDgwafQT_SnMBpr9D1hUU6k_rVI_cwUUHTkUt9E2uq3nXv9Gletp5yYsEvRafRiPvNRP34Se_r9VJVyF0OkuBOFo_FOGR492i5dc_b0_NHI5k5aAQsSWmNKSjPMLbTBHWLi63UpMl5I5LxbQNM_tal5Zua2gG-T4kzuIna_1L41ZdAkuOseAAhDx9-78DcQ4pmBtzzVJkaR9BOi6dL8CHf2NaEKZDK62magD-',
      'https://lh3.googleusercontent.com/aida/AP1WRLumx3WhRk795OUroFCbJ0TbbCNKPP5TqmVeJMhpIJ8J_r3XzlEmeKLE0r-dKZXqOTeSsdvchG82_5L97tOOsmofG5UL-IDJVa1FjDioU3Wyjj3v_vuBR03Ixt9hdEuv1cQ8zXd0p7Rbp0r4G9Kj6YGRXU8uXuYFfiAYnM5Qq2HRN4Kzh0-KVBX_tCUh1nRyaTozQMmJ0EZz5Dormb-DsKfob4sJpPNmGa6NzDfHBbxU3VIJaHADjTmgw48Z'
    ],
    size: '28 m²',
    capacity: '1 Adult or 1 Couple',
    bedType: '1 Queen Bed',
    amenities: [
      'Complimentary Ultra High-Speed Wi-Fi',
      'Individual Climatic Control AC System',
      'Premium Rainforest Shower & Vanity Kit',
      'Minibar stocked with local organic fruit beverages',
      '42-inch Smart IPS LED TV',
      'Coffee & Premium Nepalese Tea Essentials',
      'Eco-friendly personal care kit'
    ],
    icons: ['wifi', 'wind', 'shower-head']
  },
  {
    id: 'deluxe-premium',
    name: 'Deluxe Premium',
    tagline: 'Panoramic Views and Bespoke Nepal finishes',
    startingPrice: 75,
    description: 'Elevated luxury comfort with breathtaking panoramic city and heritage views. Meticulously engineered using bespoke interior elements, featuring a relaxation lounge area, high-end bathrobes, flat-panel systems, high density memory foam beds, and premium access privileges.',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLs-XyiepFSZyuW78YYu4yIaQvqSxEQcspzigelyU7Q1tsoBc7KU-njCeOkUmYibJpi7WrAe2FphpD9JNJC26RHzVo3VKSgg_PGz4DaC96gY_iS6MxYQi-Exwye9D6RmwNcWM0Mk8qabOn2LUXOfF9t1yBFdU1r-nIq1nVt5xbtB4SVbQezDjHfQTL6xSQe8n2W1YskbvzkrZMq3BN9kMlNWSvXIRdo4F8KdVHBamJsEXROntdOfcNuV35CW',
    gallery: [
      'https://lh3.googleusercontent.com/aida/AP1WRLs-XyiepFSZyuW78YYu4yIaQvqSxEQcspzigelyU7Q1tsoBc7KU-njCeOkUmYibJpi7WrAe2FphpD9JNJC26RHzVo3VKSgg_PGz4DaC96gY_iS6MxYQi-Exwye9D6RmwNcWM0Mk8qabOn2LUXOfF9t1yBFdU1r-nIq1nVt5xbtB4SVbQezDjHfQTL6xSQe8n2W1YskbvzkrZMq3BN9kMlNWSvXIRdo4F8KdVHBamJsEXROntdOfcNuV35CW',
      'https://lh3.googleusercontent.com/aida/AP1WRLvNBcsLKp_Tco_Xw0lLiMCbLWI_foWpKGZDC0cYTcE4n-sUK44szWdRbloSdvUH99CoJWTDIXgYAiLgxagxNkJSIErc8XJd5jOwWmjJ7a-RsmPECmaUO4XMdN1xq7XIETcluFvkDtuB38D9Ytivp1MTTz2QIPwrun_gVzOhmJK6CVxR0EkVbU6dm7xV-CYBwS9Al_whmOPtRxjA6g-p1WHxswfiWdrmrcySCS8wOjEPuoEK-UOwRXGBsCA',
      'https://lh3.googleusercontent.com/aida/AP1WRLumx3WhRk795OUroFCbJ0TbbCNKPP5TqmVeJMhpIJ8J_r3XzlEmeKLE0r-dKZXqOTeSsdvchG82_5L97tOOsmofG5UL-IDJVa1FjDioU3Wyjj3v_vuBR03Ixt9hdEuv1cQ8zXd0p7Rbp0r4G9Kj6YGRXU8uXuYFfiAYnM5Qq2HRN4Kzh0-KVBX_tCUh1nRyaTozQMmJ0EZz5Dormb-DsKfob4sJpPNmGa6NzDfHBbxU3VIJaHADjTmgw48Z'
    ],
    size: '42 m²',
    capacity: '2 Adults, 1 Child',
    bedType: '1 Royal King Bed',
    amenities: [
      'Complimentary Airport Pick-up & Drop',
      'Buffet breakfast access at the signature restaurant',
      'Personalized Welcome drink on arrival',
      'Ultra high-speed premium Wi-Fi system',
      'Heated bathroom tiles with customized vanity options',
      '55-inch Curved Smart TV with streaming integrations',
      'Bespoke espresso coffee makers & organic capsules'
    ],
    icons: ['wifi', 'wind', 'tv', 'coffee'],
    popular: true
  },
  {
    id: 'family-grand',
    name: 'Family Grand',
    tagline: 'Expansive Splendor for Shared Journeys',
    startingPrice: 110,
    description: 'Interconnected premier rooms and ample modern living space for the ultimate family legacy and pilgrimage experience. Featuring dual bathrooms, kid-friendly setups, dining area, absolute acoustic isolation, and dedicated personal butler on-demand.',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLv5BCyQjoc1tyo3Y6KwaP24h1a_7WS1UDSwHCt3XgikfDRVrmwbXxP_O5IVDEhqZRG5tnAMavfUKCaXBjGGVPhlInfVQ8ZYZAT-FXoQCHgjvmVvIQvfH26juZJbHfZOXx61efS5Ycn0EU1uMFONFEVwmZO68i83ybLR334RHvidT-d01pVB0ZwKnKx9DD4L2ljIULXWsZUgtrgIqgxeV8b8Bo94vgb6yCq1XwhvqGFlPpZMRF08664T__bs',
    gallery: [
      'https://lh3.googleusercontent.com/aida/AP1WRLv5BCyQjoc1tyo3Y6KwaP24h1a_7WS1UDSwHCt3XgikfDRVrmwbXxP_O5IVDEhqZRG5tnAMavfUKCaXBjGGVPhlInfVQ8ZYZAT-FXoQCHgjvmVvIQvfH26juZJbHfZOXx61efS5Ycn0EU1uMFONFEVwmZO68i83ybLR334RHvidT-d01pVB0ZwKnKx9DD4L2ljIULXWsZUgtrgIqgxeV8b8Bo94vgb6yCq1XwhvqGFlPpZMRF08664T__bs',
      'https://lh3.googleusercontent.com/aida/AP1WRLv_oULFvUdcyMeijAKE1NZOQfnXpL9lfpf7ipXBRbz0x3KOM27juCN8z5foNXHQlG9ph6CS05W1ZC5pKD8w9KM4JJRN3bFgm_dln4fmTSCdarRE4Wn8J2OMh8YvLwusI08ZYVUlHru4V3Kh3rdzLSq-pxY4i-Y5SdnxevuRTWTQGDbquW5RMsHTrCP4-0u8s0DuPtWOlnMHCqtKElHQVOK4GAKx_gQaS3jDeQApZ3kYea95iG0uYj1Yd2M',
      'https://lh3.googleusercontent.com/aida/AP1WRLslij2lZKczIvjeh_a_pJOBY3n8wuKw1k6SpQn9e7vTewIlMJ-i-f6G2qiKS85fBQetVnlVkKsKNS-KO6miEpLZ5ZQVHEulilUG0DjcWKmHBh3W_vzeX6lggs1GF4Z0ZZoVFtUz0nAVTxb2evKbKAvxx26_Uid-Np84fepcFarG8N1gwSIqZBIHdulztAEOcWOljp84NEvmhukt9cNf9Yi7Hn31B5P_ggug2yCHW7JjhOtrDjLKzCf9vxzW'
    ],
    size: '64 m²',
    capacity: '4 Adults, 2 Children',
    bedType: '2 Premium Double Beds',
    amenities: [
      'Generous living area with dual-set premium sofa lounge',
      'Complimentary high-speed premium fibers throughout',
      'Fully equipped kitchen pantry with high-end appliances',
      'Two fully isolated master luxury bathrooms',
      'Kids Welcome gift, activity box, and children care accessories',
      'Daily premium high tea experience included',
      'Butler assistance for travel, bookings, and baggage packaging'
    ],
    icons: ['wifi', 'wind', 'kitchen', 'users']
  }
];

export const FACILITIES_DATA: AmenityDetail[] = [
  {
    id: 'free-wifi',
    name: 'FREE WIFI',
    category: 'Connectivity',
    iconName: 'wifi',
    description: 'Gigabit fiber internet across the entire resort, meeting business-class standard.',
    hours: '24/7 Access',
    highlight: '1000 Mbps Speed'
  },
  {
    id: 'fine-dining',
    name: 'FINE DINING',
    category: 'Gastronomy',
    iconName: 'utensils',
    description: 'Signature Nepalese delicacies and fine international cuisine prepared by curated high-end chefs.',
    hours: '06:00 AM - 11:30 PM',
    highlight: 'Curated Chefs'
  },
  {
    id: '24-7-desk',
    name: '24/7 DESK',
    category: 'Service',
    iconName: 'phone',
    description: 'A round-the-clock helpful concierge and security desk to take care of tour requests and guest assistance.',
    hours: '24 Hours',
    highlight: 'Multilingual Team'
  },
  {
    id: 'valet',
    name: 'VALET',
    category: 'Convenience',
    iconName: 'car',
    description: 'Complimentary safe parking with elegant valet services to handle your transport seamlessly.',
    hours: '24 Hours',
    highlight: 'Secure Parking'
  },
  {
    id: 'luxe-gym',
    name: 'LUXE GYM',
    category: 'Wellness',
    iconName: 'dumbbell',
    description: 'Fully equipped professional fitness center with treadmills, free weights, and cardio options.',
    hours: '05:00 AM - 10:00 PM',
    highlight: 'Technogym Kits'
  },
  {
    id: 'wellness-spa',
    name: 'WELLNESS SPA',
    category: 'Relaxation',
    iconName: 'flower',
    description: 'Traditional Ayurvedic full-body massage therapy and soothing spa treatments to reset your body.',
    hours: '08:00 AM - 09:00 PM',
    highlight: 'Ayurvedic Therapy'
  },
  {
    id: 'sky-pool',
    name: 'SKY POOL',
    category: 'Leisure',
    iconName: 'waves',
    description: 'Infinity swimming pool looking over the city of Bhairahawa with premium poolside bar access.',
    hours: '06:00 AM - 08:00 PM',
    highlight: 'Panoramic Views'
  },
  {
    id: 'conference',
    name: 'CONFERENCE',
    category: 'Business',
    iconName: 'users-round',
    description: 'Executive conference rooms fully suited with projection screens, audio-visual systems, and tea catering.',
    hours: 'Prior Booking',
    highlight: 'Up to 200 Guests'
  },
  {
    id: 'shuttle',
    name: 'SHUTTLE',
    category: 'Transport',
    iconName: 'bus',
    description: 'Comfortable private premium shuttle services to lumbini heritage sites and instant airport pick up.',
    hours: 'On Demand',
    highlight: 'Luxury Sedans'
  },
  {
    id: 'laundry',
    name: 'LAUNDRY',
    category: 'Service',
    iconName: 'shirt',
    description: 'Express laundry, professional dry-cleaning, and pressing services delivered direct to your door.',
    hours: '07:00 AM - 08:00 PM',
    highlight: 'Same Day Delivery'
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: 'rev-1',
    author: 'David Chen',
    location: 'Singapore',
    rating: 5,
    avatar: 'https://lh3.googleusercontent.com/aida/AP1WRLuaneRNVP2chRjGK88d756YPbWvYO2XkrLxJnK3PJjewSA1QANjg_LKHN9pj_wjYwDrSA0sRT_CmxZ3QUo-WDMN6Uu4LwTKaqF8-s-32Jn0sm_JGzTO-D2CuHb-5zdrb7Iuh1NOizle6uMcFsVuc10DMBqeAhnyCdWD4Wldw3xH33l4X1fvl6HwmC5OyvL-dynm-fz9UNcdzBDL2hOmtyzLfZIGtyE25fV2soG6k-KZLBGYSe2v1XfYUrIX',
    text: 'An absolute oasis of calm in Bhairahawa. The level of hospitality was warm and impeccable, and the proximity to Lumbini made our spiritual journey effortless. Visited with my family and the Deluxe Premium rooms are phenomenal.',
    date: '2026-05-18'
  },
  {
    id: 'rev-2',
    author: 'Anjali Sharma',
    location: 'Kathmandu, Nepal',
    rating: 5,
    avatar: 'https://lh3.googleusercontent.com/aida/AP1WRLuKwEOlM99lbvIjxfI-P576S8H5c5GFUVuk7yhSJfvBBnZVGo_PKlA7IFLb3AUCwIVTESIHESK_GUrtPBBvO3i5OP4_mow5646LrtpgV2AN1uN5fNT8t_Tubq5nTNrN4nPK3g4ocmycvokybVswSFm6902sdAUWND06KoJj4NicMmOIQd-5tG6CGEG6iYu1r_6m29MQZJOHAOdyO7R25ye_5ee_b8D8nFGfdVwvpwz2AGsV4lYDVKcs1FWV',
    text: 'The restaurant dining experience was exceptional. Excellent fusion of traditional recipes with a gourmet twist. Easily the best luxury option in Bhairahawa for travelers. The rooftop pool view matches five-star properties across the world.',
    date: '2026-05-29'
  }
];

export const ATTRACTIONS_DATA: Attraction[] = [
  {
    id: 'mayadevi',
    name: 'Maya Devi Temple',
    description: 'The spiritual heart of Lumbini, a world heritage site of profound tranquility marking the exact birthplace of Lord Buddha.',
    distance: '18 km from Hotel',
    timeAway: '25 MINS AWAY',
    type: 'drive',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLslij2lZKczIvjeh_a_pJOBY3n8wuKw1k6SpQn9e7vTewIlMJ-i-f6G2qiKS85fBQetVnlVkKsKNS-KO6miEpLZ5ZQVHEulilUG0DjcWKmHBh3W_vzeX6lggs1GF4Z0ZZoVFtUz0nAVTxb2evKbKAvxx26_Uid-Np84fepcFarG8N1gwSIqZBIHdulztAEOcWOljp84NEvmhukt9cNf9Yi7Hn31B5P_ggug2yCHW7JjhOtrDjLKzCf9vxzW',
    link: 'https://maps.google.com/?q=Maya+Devi+Temple+Lumbini'
  },
  {
    id: 'airport',
    name: 'Gautam Buddha Airport',
    description: 'Your premier gateway to western Nepal and direct flight connections, designed with passenger convenience at the core.',
    distance: '6 km from Hotel',
    timeAway: '10 MINS AWAY',
    type: 'flight',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLvZ_t2uuL76MnZ6BgVdwo1zXy2NbV2O14JsW1CtxtH_0F3ms-l_z2tEiYWdmpgUzcjrULzueDl7B6ZRHSzHbyEiQbmHlnt9BYdQMpgnHY0cof-2BDmZfW3UqbQP4TIHtrtKj5XDJeclxhD62d7xaVU8bboN1RG--7PmgsBVOTCqDnBnPjqpbZDe1F39ZyPtEVQvrXkmtW-0Om-A-lwWRU1dvXjcK95tdqn2zw-TZ6r2DOm_vDa9PPMkm0M',
    link: 'https://maps.google.com/?q=Gautam+Buddha+Airport+Bhairahawa'
  }
];

export const FAQ_DATA = [
  {
    question: 'How close is Luxe Bhairahawa to the Gautam Buddha International Airport?',
    answer: 'The resort is strategically located just 6 kilometers (about 10 minutes drive) away from the airport. We offer complimentary luxury pickup and drop services for all suites booked directly via our website.'
  },
  {
    question: 'Does the hotel provide guided tours to the key Lumbini Buddhist pilgrimage sites?',
    answer: 'Yes! We have an experienced custom travel desk inside our lobby. We offer premium private guides, air-conditioned luxury sedans, custom pilgrimage itineraries, and meditation session setups at the Maya Devi Temple & peace monastery zones.'
  },
  {
    question: 'What is the check-in and check-out policy at the hotel?',
    answer: 'The standard check-in time is at 2:00 PM and check-out is at 11:00 AM. Based on flight times or business schedules, we offer flexible check-in or late check-outs, subject to availability. Please let our custom team know your requirements.'
  },
  {
    question: 'What wellness options are available within the facility?',
    answer: 'Our guests enjoy complimentary unlimited access to the fully equipped TechnoGym cardiovascular center and our outdoor high-view Infinity Sky Pool. For advanced meditation, body massage, and therapeutic Ayurvedic hot stone massages, you can schedule slots at our signature Wellness Spa Room.'
  }
];

export const GALLERY_IMAGES = [
  {
    url: 'https://lh3.googleusercontent.com/aida/AP1WRLvNBcsLKp_Tco_Xw0lLiMCbLWI_foWpKGZDC0cYTcE4n-sUK44szWdRbloSdvUH99CoJWTDIXgYAiLgxagxNkJSIErc8XJd5jOwWmjJ7a-RsmPECmaUO4XMdN1xq7XIETcluFvkDtuB38D9Ytivp1MTTz2QIPwrun_gVzOhmJK6CVxR0EkVbU6dm7xV-CYBwS9Al_whmOPtRxjA6g-p1WHxswfiWdrmrcySCS8wOjEPuoEK-UOwRXGBsCA',
    category: 'Leisure',
    title: 'Infinity Sky Pool overlooking Bhairahawa'
  },
  {
    url: 'https://lh3.googleusercontent.com/aida/AP1WRLumx3WhRk795OUroFCbJ0TbbCNKPP5TqmVeJMhpIJ8J_r3XzlEmeKLE0r-dKZXqOTeSsdvchG82_5L97tOOsmofG5UL-IDJVa1FjDioU3Wyjj3v_vuBR03Ixt9hdEuv1cQ8zXd0p7Rbp0r4G9Kj6YGRXU8uXuYFfiAYnM5Qq2HRN4Kzh0-KVBX_tCUh1nRyaTozQMmJ0EZz5Dormb-DsKfob4sJpPNmGa6NzDfHBbxU3VIJaHADjTmgw48Z',
    category: 'Gastronomy',
    title: 'Signature Elite restaurant & lounge'
  },
  {
    url: 'https://lh3.googleusercontent.com/aida/AP1WRLvk7bpLLSJIIpOOw_KlqbrkwYRw8w3jGqT8dj0hhAKaNAdRHyzybOajvSp3CjP3wrT_bFndxRkS9IKwzAzzJHm88E9RPvWN9iWzbft8LUFHeqY3nVfNFhvRhV5ws0hduMzNocHt5qD_75MEDmmMdzy_5E2LbeiWPXl-V9oZmtfwPPOq1nkKGHZwvxKCdaZ8XPMvll8pJ8LJCJjpAld7jaGfxr7Eq1OAufzGrt_8l9i7llr7fjeNi5AQSXU',
    category: 'Relaxation',
    title: 'Therapeutic and traditional Wellness Spa Room'
  },
  {
    url: 'https://lh3.googleusercontent.com/aida/AP1WRLtelbs0p-rEKvpIk7Huu7TsDgwafQT_SnMBpr9D1hUU6k_rVI_cwUUHTkUt9E2uq3nXv9Gletp5yYsEvRafRiPvNRP34Se_r9VJVyF0OkuBOFo_FOGR492i5dc_b0_NHI5k5aAQsSWmNKSjPMLbTBHWLi63UpMl5I5LxbQNM_tal5Zua2gG-T4kzuIna_1L41ZdAkuOseAAhDx9-78DcQ4pmBtzzVJkaR9BOi6dL8CHf2NaEKZDK62magD-',
    category: 'Lobby',
    title: 'Luxe Grand Atrium'
  },
  {
    url: 'https://lh3.googleusercontent.com/aida/AP1WRLs-XyiepFSZyuW78YYu4yIaQvqSxEQcspzigelyU7Q1tsoBc7KU-njCeOkUmYibJpi7WrAe2FphpD9JNJC26RHzVo3VKSgg_PGz4DaC96gY_iS6MxYQi-Exwye9D6RmwNcWM0Mk8qabOn2LUXOfF9t1yBFdU1r-nIq1nVt5xbtB4SVbQezDjHfQTL6xSQe8n2W1YskbvzkrZMq3BN9kMlNWSvXIRdo4F8KdVHBamJsEXROntdOfcNuV35CW',
    category: 'Suites',
    title: 'Custom architecture layout of premium suite'
  },
  {
    url: 'https://lh3.googleusercontent.com/aida/AP1WRLv_oULFvUdcyMeijAKE1NZOQfnXpL9lfpf7ipXBRbz0x3KOM27juCN8z5foNXHQlG9ph6CS05W1ZC5pKD8w9KM4JJRN3bFgm_dln4fmTSCdarRE4Wn8J2OMh8YvLwusI08ZYVUlHru4V3Kh3rdzLSq-pxY4i-Y5SdnxevuRTWTQGDbquW5RMsHTrCP4-0u8s0DuPtWOlnMHCqtKElHQVOK4GAKx_gQaS3jDeQApZ3kYea95iG0uYj1Yd2M',
    category: 'Suites',
    title: 'Standard suite layout with business desk integration'
  }
];
