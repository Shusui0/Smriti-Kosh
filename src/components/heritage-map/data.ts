export interface CountryData {
  id: string;
  name: string;
  isoCode?: string; // Natural Earth ISO 3166-1 numeric code
  lat: number;
  lng: number;
  color: string; // flag color
  description: string;
  unescoRef?: string;
  contributors?: string[];
  timeline?: string;
  previewImage?: string;
  storiesCount?: number;
  traditionsCount?: number;
  languagesCount?: number;
  villagesCount?: number;
}

export const countriesList: CountryData[] = [
  {
    id: "india",
    name: "India",
    isoCode: "356",
    lat: 20.5937,
    lng: 78.9629,
    color: "#FF9933", // Saffron
    description: "A land of ancient Vedic chants, oral epics, and diverse living traditions rooted in thousands of years of cultural synthesis.",
    unescoRef: "UNESCO Representative List of the Intangible Cultural Heritage of Humanity (14 inscriptions)",
    contributors: ["Dr. Aranya Sen (IGNCA)", "Prof. K. Srinivasan", "Smriti Project Team"],
    timeline: "3000 BCE - Present",
    previewImage: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1200",
    storiesCount: 2451,
    traditionsCount: 742,
    languagesCount: 197,
    villagesCount: 132
  },
  {
    id: "japan",
    name: "Japan",
    isoCode: "392",
    lat: 36.2048,
    lng: 138.2529,
    color: "#BC002D", // Crimson
    description: "Preserving the delicate balance between Shinto animism, Zen aesthetics, and centuries-old crafts passed through generations of master artisans.",
    unescoRef: "UNESCO Intangible Cultural Heritage of Humanity (22 elements)",
    contributors: ["Koji Watanabe (Tokyo University of Arts)", "Yuki Tanaka"],
    timeline: "Jomon Period - Present",
    previewImage: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200",
    storiesCount: 1840,
    traditionsCount: 520,
    languagesCount: 14,
    villagesCount: 88
  },
  {
    id: "brazil",
    name: "Brazil",
    isoCode: "076",
    lat: -14.2350,
    lng: -51.9253,
    color: "#2DCC70", // Green
    description: "A vibrant fusion of indigenous Amazonian wisdom, African rhythmic heritage, and Portuguese traditions.",
    unescoRef: "UNESCO Intangible Cultural Heritage List (9 items)",
    contributors: ["Mariana Silva (IPHAN)", "Carlos Guedes"],
    timeline: "Pre-Columbian - Present",
    previewImage: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?q=80&w=1200",
    storiesCount: 1210,
    traditionsCount: 390,
    languagesCount: 180,
    villagesCount: 94
  },
  {
    id: "france",
    name: "France",
    isoCode: "250",
    lat: 46.2276,
    lng: 2.2137,
    color: "#4183D7", // Royal Blue
    description: "Centuries of culinary philosophy, regional craftsmanship, and oral storytelling traditions from Brittany to the French Alps.",
    unescoRef: "UNESCO Intangible Cultural Heritage List (15 elements)",
    contributors: ["Jean-Pierre Dubois (Sorbonne)", "Dr. Marie Laurent"],
    timeline: "Megalithic Era - Present",
    previewImage: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200",
    storiesCount: 960,
    traditionsCount: 310,
    languagesCount: 28,
    villagesCount: 65
  },
  {
    id: "italy",
    name: "Italy",
    isoCode: "380",
    lat: 41.8719,
    lng: 12.5674,
    color: "#26A65B", // Green
    description: "The birthplace of opera, Renaissance guild crafts, Mediterranean culinary philosophy, and deeply rooted local festivals.",
    unescoRef: "UNESCO Intangible Cultural Heritage List (12 inscriptions)",
    contributors: ["Elena Rossi (Ministry of Culture)", "Dr. Giovanni Moretti"],
    timeline: "Etruscan Era - Present",
    previewImage: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=1200",
    storiesCount: 1420,
    traditionsCount: 480,
    languagesCount: 34,
    villagesCount: 110
  },
  {
    id: "mexico",
    name: "Mexico",
    isoCode: "484",
    lat: 23.6345,
    lng: -102.5528,
    color: "#006847", // Mexican Green
    description: "Mesoamerican culinary foundations, Day of the Dead indigenous festivities, and mariachi traditions.",
    unescoRef: "UNESCO Intangible Cultural Heritage List (10 elements)",
    contributors: ["INAH Mexico", "Sofia Ramirez"],
    timeline: "Olmec Era - Present",
    previewImage: "https://images.unsplash.com/photo-1518638150340-f706e86654de?q=80&w=1200",
    storiesCount: 1150,
    traditionsCount: 340,
    languagesCount: 68,
    villagesCount: 79
  }
];

export interface GraphNode {
  id: string;
  label: string;
  type: "country" | "state" | "district" | "village" | "tradition" | "story" | "interview" | "audio" | "photo" | "recipe" | "festival";
  description: string;
  details?: {
    image?: string;
    audioUrl?: string;
    transcript?: string;
    timeline?: string;
    relatedMemories?: string[];
    contributors?: string[];
    unescoRef?: string;
  };
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
}

export const getHeritageGraphData = (countryId: string): { nodes: GraphNode[]; edges: GraphEdge[] } => {
  if (countryId === "india") {
    return {
      nodes: [
        {
          id: "india-node",
          label: "India",
          type: "country",
          description: "Smriti Kosha Indian Archives - Living Oral Histories and Traditional Knowledge Systems.",
          details: {
            unescoRef: "Vedic Chanting, Kutiyattam, Ramlila",
            contributors: ["IGNCA Delhi", "Dr. Aranya Sen"],
            timeline: "Vedic Era to Modern Day"
          }
        },
        {
          id: "maharashtra",
          label: "Maharashtra",
          type: "state",
          description: "Western coastal state rich in folk theater, military heritage, and devotional music.",
          details: { timeline: "Satavahana Dynasty - Present" }
        },
        {
          id: "pune",
          label: "Pune District",
          type: "district",
          description: "Historical and cultural capital of Maharashtra, nestled in the Sahyadri mountains."
        },
        {
          id: "purandar",
          label: "Purandar Village",
          type: "village",
          description: "An ancient village known for its historic fort, traditional farming, and rich folklore."
        },
        {
          id: "lavani",
          label: "Lavani Folk Dance",
          type: "tradition",
          description: "A combination of traditional song and dance, particularly performed to the beats of Dholki.",
          details: { unescoRef: "Nominated under Folk Arts Category" }
        },
        {
          id: "rhythm-hills",
          label: "The Rhythm of the Hills",
          type: "story",
          description: "A long-form narrative capturing the history of Lavani performance in rural Pune.",
          details: {
            image: "https://images.unsplash.com/photo-1582533561751-ef6f6ab93a2e?q=80&w=1200",
            timeline: "Late 18th Century origins to current day conservation"
          }
        },
        {
          id: "lavani-int",
          label: "Interview: Grandma Kanta Bai",
          type: "interview",
          description: "An interactive oral testimony from an 82-year-old Lavani performer detailing her life under the patronages.",
          details: {
            transcript: "We used to perform under the lanterns. The beats of the dholki were our heartbeat. The young generation should keep this fire alive...",
            contributors: ["Recorded by Smriti Volunteer Rohit"]
          }
        },
        {
          id: "lavani-audio",
          label: "Audio: Dholki Instrumental beats",
          type: "audio",
          description: "Field recording of traditional dholki syncopated rhythms.",
          details: {
            audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
          }
        },
        {
          id: "lavani-photo",
          label: "Photo: Nine-Yard Sari Attire",
          type: "photo",
          description: "Visual documentation of the Nauvari sari draping and traditional Ghungroo bells.",
          details: {
            image: "https://images.unsplash.com/photo-1610123598575-27d2db50ab8a?q=80&w=1200"
          }
        },
        {
          id: "purandar-recipe",
          label: "Recipe: Jaggery Puran Poli",
          type: "recipe",
          description: "Traditional sweet flatbread prepared during spring festivals with hand-pounded chana dal and nutmeg.",
          details: {
            transcript: "1. Boil Bengal gram. 2. Grind with organic jaggery. 3. Stuff in wheat dough. 4. Roast on clay tawa with pure ghee."
          }
        },
        {
          id: "shivaji-fest",
          label: "Festival: Shivaji Jayanti",
          type: "festival",
          description: "A massive local festival in Purandar commemorating the birth of the Maratha Emperor with traditional Dhol Tasha drums.",
          details: {
            timeline: "Annually on February 19"
          }
        }
      ],
      edges: [
        { id: "e1", source: "india-node", target: "maharashtra" },
        { id: "e2", source: "maharashtra", target: "pune" },
        { id: "e3", source: "pune", target: "purandar" },
        { id: "e4", source: "purandar", target: "lavani" },
        { id: "e5", source: "lavani", target: "rhythm-hills" },
        { id: "e6", source: "rhythm-hills", target: "lavani-int" },
        { id: "e7", source: "lavani-int", target: "lavani-audio" },
        { id: "e8", source: "lavani-int", target: "lavani-photo" },
        { id: "e9", source: "purandar", target: "purandar-recipe" },
        { id: "e10", source: "purandar", target: "shivaji-fest" }
      ]
    };
  } else if (countryId === "japan") {
    return {
      nodes: [
        {
          id: "japan-node",
          label: "Japan",
          type: "country",
          description: "Smriti Kosha East Asian Archives - Traditional Crafts and Animistic Rituals.",
          details: { unescoRef: "Kabuki, Washi paper-making, Nogaku" }
        },
        {
          id: "kyoto",
          label: "Kyoto Prefecture",
          type: "state",
          description: "The historical heart of Japanese imperial culture and classic arts."
        },
        {
          id: "uji",
          label: "Uji District",
          type: "district",
          description: "Renowned for its tea cultivation, ancient shrines, and literature roots."
        },
        {
          id: "wazuka",
          label: "Wazuka Tea Village",
          type: "village",
          description: "A picturesque tea farming village nestled in lush rolling green hills."
        },
        {
          id: "tea-ceremony",
          label: "Chanoyu (Tea Way)",
          type: "tradition",
          description: "The choreographic ritual of preparing and serving green tea, influenced by Zen Buddhism."
        },
        {
          id: "zen-bowl",
          label: "A Forest in a Bowl",
          type: "story",
          description: "A narrative on the spiritual dimensions of tea farming and mindfulness in Wazuka.",
          details: { image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=1200" }
        },
        {
          id: "tea-int",
          label: "Interview: Master Senji",
          type: "interview",
          description: "An 89-year-old tea cultivator explaining the delicate art of shade-growing matcha leaves.",
          details: {
            transcript: "When you shade the leaves, the plant searches for light, concentrating the sweetness. It is like human life; struggle brings out our finest qualities.",
            contributors: ["Recorded by Kyoto Cultural Association"]
          }
        },
        {
          id: "tea-audio",
          label: "Audio: Whispering Bamboo Whisk",
          type: "audio",
          description: "ASMR audio of the bamboo whisk (Chasen) creating micro-foam in a ceramic bowl.",
          details: { audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" }
        },
        {
          id: "tea-photo",
          label: "Photo: Mossy Stone Lantern",
          type: "photo",
          description: "Photography of the entry path to the tea house, symbolizing the detachment from the outer world.",
          details: { image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200" }
        },
        {
          id: "tea-recipe",
          label: "Recipe: Shade-grown Matcha",
          type: "recipe",
          description: "The precise temperature and whisking instructions to serve high-grade ceremonial matcha.",
          details: { transcript: "Use 80°C soft spring water. Whisk in a W-shape pattern rapidly using a 120-prong bamboo whisk until fine froth forms." }
        },
        {
          id: "chagenkyo-fest",
          label: "Festival: Chagenkyo Tea Fest",
          type: "festival",
          description: "Autumn celebration in Wazuka offering tea tastings directly in the terraced hills."
        }
      ],
      edges: [
        { id: "ej1", source: "japan-node", target: "kyoto" },
        { id: "ej2", source: "kyoto", target: "uji" },
        { id: "ej3", source: "uji", target: "wazuka" },
        { id: "ej4", source: "wazuka", target: "tea-ceremony" },
        { id: "ej5", source: "tea-ceremony", target: "zen-bowl" },
        { id: "ej6", source: "zen-bowl", target: "tea-int" },
        { id: "ej7", source: "tea-int", target: "tea-audio" },
        { id: "ej8", source: "tea-int", target: "tea-photo" },
        { id: "ej9", source: "wazuka", target: "tea-recipe" },
        { id: "ej10", source: "wazuka", target: "chagenkyo-fest" }
      ]
    };
  } else {
    // Fallback for other countries (brazil, france, italy, mexico)
    const labelPrefix = countryId.charAt(0).toUpperCase() + countryId.slice(1);
    return {
      nodes: [
        {
          id: `${countryId}-node`,
          label: labelPrefix,
          type: "country",
          description: `Living memory archive of cultural practices in ${labelPrefix}.`
        },
        {
          id: `${countryId}-region`,
          label: `${labelPrefix} Heritage Site`,
          type: "state",
          description: `Historically rich regional hub representing ${labelPrefix}.`
        },
        {
          id: `${countryId}-district`,
          label: `${labelPrefix} District`,
          type: "district",
          description: "A localized repository of distinct oral histories."
        },
        {
          id: `${countryId}-village`,
          label: `${labelPrefix} Village`,
          type: "village",
          description: "A tight-knit rural community preserving artisan techniques."
        },
        {
          id: `${countryId}-tradition`,
          label: `Artisanal Craftwork`,
          type: "tradition",
          description: "Generational craftsmanship passed down verbally without manuals.",
          details: { unescoRef: "UNESCO Representative Masterpieces" }
        },
        {
          id: `${countryId}-story`,
          label: `Echoes of the Ancestors`,
          type: "story",
          description: "A cinematic narrative recounting the oral origins of this craft.",
          details: { image: "https://images.unsplash.com/photo-1472214222555-d404758b1c42?q=80&w=1200" }
        },
        {
          id: `${countryId}-int`,
          label: "Interview: The Eldest Artisan",
          type: "interview",
          description: "A compelling recording highlighting the risk of extinction of this lineage.",
          details: {
            transcript: "My hands are old, but when I mold this material, my ancestors guide my touch. I hope someone carries the flame.",
            contributors: ["Smriti Archive Team"]
          }
        },
        {
          id: `${countryId}-audio`,
          label: "Audio: Ambience of the Workshop",
          type: "audio",
          description: "Binaural recording capturing the sounds of carving tools and rustic wind.",
          details: { audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" }
        }
      ],
      edges: [
        { id: `e-${countryId}-1`, source: `${countryId}-node`, target: `${countryId}-region` },
        { id: `e-${countryId}-2`, source: `${countryId}-region`, target: `${countryId}-district` },
        { id: `e-${countryId}-3`, source: `${countryId}-district`, target: `${countryId}-village` },
        { id: `e-${countryId}-4`, source: `${countryId}-village`, target: `${countryId}-tradition` },
        { id: `e-${countryId}-5`, source: `${countryId}-tradition`, target: `${countryId}-story` },
        { id: `e-${countryId}-6`, source: `${countryId}-story`, target: `${countryId}-int` },
        { id: `e-${countryId}-7`, source: `${countryId}-int`, target: `${countryId}-audio` }
      ]
    };
  }
};
