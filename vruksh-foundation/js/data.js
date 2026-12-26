/**
 * VRUKSH FOUNDATION - CORE DATA STORE
 * "A World Where Every Life Matters"
 */

const VRUKSH_DATA = {
  foundation: {
    name: "VRUKSH FOUNDATION",
    tagline: "Empathy Into Action.",
    concept: "A World Where Every Life Matters.",
    supportingStatement: "Every life deserves kindness. Every animal deserves protection. Together, we can create a world where compassion becomes action.",
    aboutStory: "Vruksh Foundation is an animal welfare initiative built on the belief that every living being deserves care, dignity and protection. From rescuing vulnerable animals to providing treatment, food and awareness, we strive to transform empathy into meaningful action.",
    emergencyHelpline: "+91 98200 45678",
    email: "care@vrukshfoundation.org",
    location: "Green Haven Sanctuary, Western Ghats Eco-Corridor, Pune - 412206",
  },

  visionMissionValues: {
    vision: {
      title: "Our Vision",
      text: "A compassionate world where animals and humans coexist in harmony, where no creature suffers from neglect, cruelty, or starvation, and where every animal's inherent right to live with dignity is protected.",
      icon: "eye"
    },
    mission: {
      title: "Our Mission",
      text: "To rescue, heal, rehabilitate and advocate for every vulnerable animal through round-the-clock emergency medical response, lifetime sanctuary shelter, community feeding routes, humane education, and transformative adoption ecosystems.",
      icon: "compass"
    },
    values: {
      title: "Our Core Values",
      list: [
        { name: "Unconditional Empathy", desc: "Every sentient creature—from stray pups to injured cows and wild deer—receives our deepest compassion." },
        { name: "Action-Driven Care", desc: "We convert sympathy into concrete medical treatment, nourishing sustenance, and lifelong sanctuary." },
        { name: "Community Synergy", desc: "Empowering neighborhoods, youth, and volunteers to be compassionate guardians of local animal life." },
        { name: "Transparency & Truth", desc: "Every rupee, every meal, and every medicine is accounted for with ethical responsibility." }
      ]
    }
  },

  services: [
    {
      id: "rescue",
      number: "01",
      title: "Animal Rescue & Emergency Response",
      shortDesc: "Rescue abandoned, injured, sick, and vulnerable animals. Provide 24/7 emergency dispatch, specialized trauma ambulances, and safe temporary shelter.",
      icon: "ambulance",
      badge: "24/7 Helpline Active",
      image: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=800&q=80",
      details: {
        tagline: "Speed is Survival: First 60 Minutes Trauma Care",
        overview: "Our rapid-response rescue fleet responds to distress calls for road accident victims, fallen animals in wells, abandoned neonates, and cruelty cases. Equipped with stretchers, oxygen support, splints, and trained para-veterinary handlers.",
        stats: "14,850+ Emergency Rescues Executed",
        keyFeatures: [
          "24/7 Rapid Response Dispatch Helpline (+91 98200 45678)",
          "Specialized hydraulic animal transport ambulances for large animals (cows, equines, deer)",
          "Sterile field stabilization and pain relief before transit",
          "Dedicated critical care ICU and isolation triage ward"
        ],
        howYouCanHelp: "Save our rescue number in your phone and report animals in distress immediately."
      }
    },
    {
      id: "treatment",
      number: "02",
      title: "Animal Treatment & Medical Care",
      shortDesc: "Comprehensive veterinary hospital facilities, orthopedic surgeries, critical care ICU, vaccinations, cancer chemotherapy, and holistic physical rehabilitation.",
      icon: "stethoscope",
      badge: "Full Veterinary Hospital",
      image: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=800&q=80",
      details: {
        tagline: "Healing Wounds, Restoring Spirits",
        overview: "Our on-site hospital provides comprehensive diagnostics, digital X-rays, blood chemistry analyzers, sterile operation theaters, and physiotherapy for amputee and paralyzed animals including custom wheeled carts.",
        stats: "28,400+ Veterinary Treatments Administered",
        keyFeatures: [
          "Advanced surgical theater for fracture fixations and soft tissue trauma",
          "Hydrotherapy and laser therapy for paralyzed dogs and spinal injury cases",
          "Free annual anti-rabies and 7-in-1 vaccination drives across 40+ villages",
          "Humane Animal Birth Control (ABC) sterilisation following AWBI standards"
        ],
        howYouCanHelp: "Sponsor a monthly medical treatment kit or surgery for a rescued animal."
      }
    },
    {
      id: "food",
      number: "03",
      title: "Animal Food Drives & Nutrition",
      shortDesc: "Organise structured daily food distribution drives for stray dogs, community cats, cows, goats, and birds. Encourage and support community feeder networks.",
      icon: "utensils",
      badge: "1,200+ Meals Daily",
      image: "https://images.unsplash.com/photo-1535268647677-300dbf3d78d1?auto=format&fit=crop&w=800&q=80",
      details: {
        tagline: "No Creature Sleeps on an Empty Stomach",
        overview: "Hunger drives distress and human-animal conflict. Our nutritional kitchen prepares fresh, protein-rich khichdi, boiled eggs, and nutrient-dense broths for street dogs, fresh green fodder for cows, and grain mixes for birds across 35 mapped routes.",
        stats: "185,000+ Wholesome Meals Distributed Annually",
        keyFeatures: [
          "Nutritious, vet-approved daily meals tailored for strays and lactating mothers",
          "Support network providing free dry kibble and grain sacks to 250+ local feeder aunties/uncles",
          "1,500+ cement fresh water bowls placed across neighborhoods during summer peaks",
          "Emergency winter warm broth drives for elderly street animals"
        ],
        howYouCanHelp: "Sponsor a community feeding bowl or donate a 20kg rice/fodder bag today."
      }
    },
    {
      id: "awareness",
      number: "04",
      title: "Animal Awareness & Humane Education",
      shortDesc: "Conduct impactful school workshops, community awareness seminars on cruelty prevention, responsible companion animal stewardship, and wildlife co-existence.",
      icon: "book-open",
      badge: "350+ Workshops Conducted",
      image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
      details: {
        tagline: "Educating Minds, Nurturing Kind Hearts",
        overview: "True prevention begins with empathy. We visit schools, colleges, and residential societies to teach the next generation how to read canine body language, peacefully coexist with street animals, and take legal action against cruelty.",
        stats: "45,000+ Students & Citizens Reached",
        keyFeatures: [
          "'Young Guardians' compassionate curriculum implemented in 65+ schools",
          "Legal workshops on the Prevention of Cruelty to Animals (PCA) Act 1960",
          "Safe bite-prevention and rabies eradication awareness sessions",
          "Distribution of reflective safety collars for highway-adjacent street dogs"
        ],
        howYouCanHelp: "Invite Vruksh Foundation to conduct a free awareness session at your school or workplace."
      }
    },
    {
      id: "adoption",
      number: "05",
      title: "Adoption & Foster Network",
      shortDesc: "Connect abandoned and rescued animals with thoroughly vetted, loving forever families. Support foster parents with medical expenses and behavior guidance.",
      icon: "heart-handshake",
      badge: "100% Loving Forever Homes",
      image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80",
      details: {
        tagline: "Don't Shop, Adopt: Pure Love Has No Breed",
        overview: "Indian street dogs (Indies) and rescued companion animals are resilient, intelligent, and deeply loyal. We run an ethical adoption process featuring home visits, temperament assessments, vaccination records, and lifelong post-adoption support.",
        stats: "1,420+ Rescued Animals Placed in Forever Homes",
        keyFeatures: [
          "Pre-adoption counseling and lifestyle-matching questionnaires",
          "Full medical vetting, deworming, microchipping, and sterilization",
          "Temporary Foster Angel network for motherless neonates and post-op patients",
          "Lifelong advisory and behavioral training support for all adoptive parents"
        ],
        howYouCanHelp: "Open your heart and home to an Indie pup, kitten, or senior rescued dog."
      }
    },
    {
      id: "outreach",
      number: "06",
      title: "Animal Protection & Community Outreach",
      shortDesc: "Empower local neighborhoods to become active animal protectors. Facilitate conflict mediation, anti-rabies drives, legal support, and volunteer squads.",
      icon: "shield-check",
      badge: "Community First",
      image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=800&q=80",
      details: {
        tagline: "Guarding the Voiceless Through Community Strength",
        overview: "We bridge the gap between apartment resident welfare associations and animal feeders. Our legal and community outreach wing resolves neighborhood tensions peacefully, files police FIRs in cruelty incidents, and establishes community care zones.",
        stats: "1,200+ Active Neighborhood Protectors Enrolled",
        keyFeatures: [
          "Rapid legal intervention desk for illegal animal displacement or poisonings",
          "Community caretaker ID cards and feeder protection support",
          "Neighborhood stray count surveys and GPS-tagged sterilization mapping",
          "Youth volunteer squads trained in safe animal handling and first aid"
        ],
        howYouCanHelp: "Join as a Neighborhood Animal Warden and protect the voiceless in your locality."
      }
    }
  ],

  animalWorld: {
    heading: "Every Soul Has a Story.",
    subheading: "Meet the courageous souls who found sanctuary, healing, and unconditional love at Vruksh Foundation. Select a species below to explore their journeys.",
    categories: [
      {
        id: "dogs",
        name: "Dogs & Pups",
        icon: "fa-dog",
        tagline: "Unbreakable spirits, boundless loyalty",
        heroImage: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=80",
        speciesDescription: "Indie dogs possess remarkable intelligence, immunity, and gentle loyalty, yet suffer high rates of vehicular trauma, dehydration, and prejudice. At Vruksh, they receive world-class trauma care, physical rehabilitation, and forever families.",
        challenges: [
          "High mortality from vehicular hit-and-runs on unlit roads",
          "Dehydration and heat exhaustion during peak summer months",
          "Cruel abandonment of older pets and pedigree breeders' discards",
          "Severe skin mange, tick fever, and preventable infectious illnesses"
        ],
        howVrukshHelps: [
          "24/7 rescue ambulances with dedicated orthopedic surgical teams",
          "Equipping street packs with high-visibility reflective safety collars",
          "Comprehensive physical rehabilitation pool and custom wheelchairs for paraplegic dogs",
          "Rigorous anti-rabies vaccination (ARV) and ABC spay/neuter drives"
        ],
        profiles: [
          {
            name: "Bruno",
            age: "2.5 Years",
            type: "Indie Champion",
            status: "Sanctuary Resident & Mobility Ambassador",
            story: "Found with severe pelvic injuries after a highway accident. Following spinal surgery and aquatic physiotherapy, Bruno now races joyfully on his custom wheels and welcomes every visitor!",
            badge: "Sanctuary Star",
            image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80"
          },
          {
            name: "Moti & Kaali",
            age: "6 Months",
            type: "Indie Sisters",
            status: "Ready for Adoption",
            story: "Rescued during torrential monsoon floods as 3-week-old motherless pups. Bottle-fed around the clock by our volunteer foster angels, they are fully vaccinated, radiant, and seeking a forever home together.",
            badge: "Adoptable",
            image: "https://images.unsplash.com/photo-1591769225440-811ad7d6eab2?auto=format&fit=crop&w=600&q=80"
          }
        ]
      },
      {
        id: "cats",
        name: "Cats & Kittens",
        icon: "fa-cat",
        tagline: "Mysterious grace, gentle murmurs of healing",
        heroImage: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=80",
        speciesDescription: "Urban felines face silent hazards: dog attacks, motor compartment entrapment, and untreated eye infections in fragile neonatal kittens. Our cozy Cattery Sanctuary provides specialized elevated climbing habitats and loving socialization.",
        challenges: [
          "Vulnerability of newborn kittens to feline panleukopenia and eye ulcers",
          "Severe injuries from vehicle engine fan-belts during winter months",
          "High abandonment rates of female cats due to misconceptions",
          "Lack of specialized pediatric foster care in urban centers"
        ],
        howVrukshHelps: [
          "Enclosed vertical climbing sanctuary with heated recovery cots",
          "Neonatal kitten incubator units with round-the-clock syringe feeding",
          "Advanced ophthalmic micro-surgery for corneal ulcer recovery",
          "Pre-adoption behavioral socialization ensuring gentle home transition"
        ],
        profiles: [
          {
            name: "Luna",
            age: "1 Year",
            type: "Domestic Calico",
            status: "Ready for Adoption",
            story: "Found trapped inside a car chassis during a stormy night. With gentle patience, she blossomed from a terrified stray into an affectionate purr-machine who loves sunbathing on laps.",
            badge: "Adoptable",
            image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=600&q=80"
          },
          {
            name: "Ollie",
            age: "3 Years",
            type: "Tabby One-Eyed Braveheart",
            status: "Sanctuary Permanent Resident",
            story: "Lost his right eye to an untreated street infection, but gained infinite courage. Ollie serves as the sanctuary's chief snuggle supervisor and greets newborn kittens with fatherly patience.",
            badge: "Sanctuary Guardian",
            image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=600&q=80"
          }
        ]
      },
      {
        id: "cows",
        name: "Cows & Calves",
        icon: "fa-cow",
        tagline: "Gentle mother figures of our pastoral heritage",
        heroImage: "https://images.unsplash.com/photo-1546445317-29f4545e9d53?auto=format&fit=crop&w=900&q=80",
        speciesDescription: "Abandoned dairy cattle and injured bulls wander dangerous highways, forced to scavenge garbage and plastic waste. Vruksh Gaushala Sanctuary offers lush pastures, organic grass, rumenotomy surgeries, and peaceful dignity.",
        challenges: [
          "Rumen plastic impaction: ingesting 30kg+ of plastic from garbage heaps",
          "Devastating highway collisions with heavy trucks at night",
          "Cruel abandonment of male calves and non-milking aging cows",
          "Severe maggot wounds, untreated hoof infections, and horn fractures"
        ],
        howVrukshHelps: [
          "Equipped hydraulic large-animal ambulances with electric winches",
          "Specialized veterinary surgery for surgical removal of ingested plastic (rumenotomy)",
          "15-acre serene green pasture sanctuary with organic Napier grass and fresh mineral water",
          "Lifetime loving retirement care for senior and physically challenged cattle"
        ],
        profiles: [
          {
            name: "Kamla & Baby Nandi",
            age: "5 Years & 4 Months",
            type: "Gir Indigenous Cattle",
            status: "Sanctuary Protected Family",
            story: "Kamla was rescued from an illegal slaughter transport with severe fractures. Under our veterinary hospital's intensive care, she gave birth to healthy calf Nandi, who has never known fear or a tether.",
            badge: "Protected Forever",
            image: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=600&q=80"
          },
          {
            name: "Ganga",
            age: "8 Years",
            type: "Desi Cow",
            status: "Plastic Free & Thriving",
            story: "Underwent a life-saving 4-hour surgery where our surgeons removed 38 kilograms of plastic bags and iron nails from her stomach. Today she grazes happily on clover and receives daily head scratches.",
            badge: "Survivor",
            image: "https://images.unsplash.com/photo-1527153857715-3908f2ae5e81?auto=format&fit=crop&w=600&q=80"
          }
        ]
      },
      {
        id: "goats",
        name: "Goats & Kids",
        icon: "fa-seedling",
        tagline: "Inquisitive, playful, and endlessly affectionate",
        heroImage: "https://images.unsplash.com/photo-1524024973431-2ad916746881?auto=format&fit=crop&w=900&q=80",
        speciesDescription: "Curious, agile, and expressive, goats are frequently subjected to harsh commercial handling or abandoned when born with congenital leg deformities. At our sanctuary, they climb custom wooden platforms and romp through fruit orchards.",
        challenges: [
          "Abandonment of kids born with orthopedic or mobility deformities",
          "Predator attacks from wild packs near suburban fringes",
          "Untreated tick-borne anemia and parasitic gastrointestinal diseases",
          "Fractures caused by reckless rural traffic"
        ],
        howVrukshHelps: [
          "Spacious natural goat playgrounds with wooden ramp structures and climbing logs",
          "Custom prosthetic splints and nutritional supplements for fragile limbs",
          "Daily feeding of fresh mulberry leaves, grain mash, and clean mineral blocks",
          "Warm insulated night barns keeping them safe from drafts and rain"
        ],
        profiles: [
          {
            name: "Bholu",
            age: "1.5 Years",
            type: "Barbari Goat",
            status: "Sanctuary Gymnast",
            story: "Born with a bent front knee that made walking painful. Fitted with an ergonomic corrective brace, Bholu now easily wins the daily race to the hay feeder and loves head-butting friends playfully.",
            badge: "Sanctuary Favorite",
            image: "https://images.unsplash.com/photo-1560807707-8cc77767d783?auto=format&fit=crop&w=600&q=80"
          }
        ]
      },
      {
        id: "deer",
        name: "Deer & Wild Antelopes",
        icon: "fa-feather-pointed",
        tagline: "Gentle guardians of the enchanted forest",
        heroImage: "https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&w=900&q=80",
        speciesDescription: "Spotted deer (Chital) and Blackbucks often stray into agricultural perimeters or highway zones, where they face feral dog pack attacks, barbed wire lacerations, and fatal stress (capture myopathy).",
        challenges: [
          "Fatal deep lacerations from razor-wire and barbed-wire agricultural fencing",
          "High vulnerability to extreme stress shock (capture myopathy) during capture",
          "Feral dog pack attacks when forest corridors are fragmented",
          "Highway accidents during dry season migrations searching for water"
        ],
        howVrukshHelps: [
          "Quiet, zero-contact wild rehabilitation enclosures mimicking natural forest cover",
          "State Forest Department licensed wildlife veterinary rescue protocol",
          "Stress-minimizing tranquilization, soft-padded transport, and intravenous fluids",
          "Successful soft release back into protected reserve forest sanctuaries"
        ],
        profiles: [
          {
            name: "Sundari",
            age: "3 Years",
            type: "Rescued Spotted Deer (Chital)",
            status: "Rehabilitated & Forest Released",
            story: "Found trapped in razor wire along a sugarcane boundary with severe flank wounds. After two months of low-stress antiseptic dressing and peaceful recovery, she rejoined her wild herd in the reserve forest.",
            badge: "Successfully Released",
            image: "https://images.unsplash.com/photo-1500463955536-f3b129758784?auto=format&fit=crop&w=600&q=80"
          }
        ]
      },
      {
        id: "rabbits",
        name: "Rabbits & Small Mammals",
        icon: "fa-paw",
        tagline: "Delicate, gentle whispers of the meadow",
        heroImage: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=900&q=80",
        speciesDescription: "Frequently purchased impulsively as classroom novelties or festive toys, rabbits are routinely dumped in public parks where domestic breeds cannot survive predators or forage safely.",
        challenges: [
          "Severe gastrointestinal stasis caused by improper seed/pellet diets",
          "Near-zero survival rate when dumped domestic bunnies face wild predators",
          "Ear mites, overgrown teeth, and painful pododermatitis (sore hocks)",
          "Overheating and heatstroke in poorly ventilated metal cages"
        ],
        howVrukshHelps: [
          "Predator-proof, subterranean burrowing warrens with cool natural earth mounds",
          "Unlimited fragrant Timothy hay, fresh dandelion leaves, and clinical dental rasping",
          "Foster pairing where bonded bunny couples are adopted together",
          "Public education debunking the 'easy starter pet' myth"
        ],
        profiles: [
          {
            name: "Snowdrop & Pip",
            age: "1 Year",
            type: "Dwarf Mix Pair",
            status: "Bonded Pair - Ready for Adoption",
            story: "Rescued from an abandoned cage in an urban park. Inseparable soulmates who groom each other constantly and perform joyous mid-air twists ('binkies') when fresh coriander arrives.",
            badge: "Adoptable Pair",
            image: "https://images.unsplash.com/photo-1535241749838-299277b6305f?auto=format&fit=crop&w=600&q=80"
          }
        ]
      },
      {
        id: "birds",
        name: "Avian & Wild Birds",
        icon: "fa-crow",
        tagline: "Restoring the freedom of sky and song",
        heroImage: "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=900&q=80",
        speciesDescription: "From black kites lacerated by glass-coated manja kite strings to dehydrated pigeons, injured parakeets, and fallen owl chicks, our Avian Aviary Hospital heals wings and reopens the skies.",
        challenges: [
          "Devastating wing-tendon cuts from glass-coated manja kite strings",
          "Severe summer dehydration leading to mid-flight swooning and falls",
          "Illegal poaching and commercial cage-bird trade",
          "Monsoon storms dislodging fragile tree nests and fledglings"
        ],
        howVrukshHelps: [
          "Micro-surgical microsuture repair for sliced avian flight tendons",
          "Specialized 60-foot flight aviaries allowing birds to rebuild flight muscles",
          "Baby bird hand-rearing brooders with insectivorous formula feeding",
          "Citywide rooftop clay bird-bath placement drives"
        ],
        profiles: [
          {
            name: "Garuda",
            age: "Adult",
            type: "Black Kite (Milvus migrans)",
            status: "Flight Aviary Training",
            story: "Suffered a severed primary wing tendon caused by deadly Chinese manja. After microscopic nerve grafting and 8 weeks in our circular flight tunnel, Garuda is preparing for his glorious return to the skies.",
            badge: "Recovery Flying",
            image: "https://images.unsplash.com/photo-1516610121972-e18b5fe08716?auto=format&fit=crop&w=600&q=80"
          }
        ]
      },
      {
        id: "wildlife",
        name: "Rescued Wildlife",
        icon: "fa-paw",
        tagline: "Protecting the wild heart of our ecosystem",
        heroImage: "https://images.unsplash.com/photo-1534188753412-3e26d0d618d6?auto=format&fit=crop&w=900&q=80",
        speciesDescription: "Non-venomous and venomous snakes, civet cats, monitor lizards, and rescued monkeys require careful, humane handling to minimize human-wildlife conflict and maintain biodiversity balance.",
        challenges: [
          "Mob panic leading to the killing of non-venomous snakes and reptiles",
          "Electrocution of monkeys on high-voltage suburban power lines",
          "Loss of wildlife corridors through rapid urbanization",
          "Accidental fall of wildlife into deep, open agricultural wells"
        ],
        howVrukshHelps: [
          "24/7 snake and reptile rescue team with professional equipment and safety hooks",
          "Tree-corridor canopy bridges constructed across busy rural roads",
          "Well rescue kits with safety harnesses to lift fallen wild creatures safely",
          "Public education workshops dispelling fear and celebrating ecological balance"
        ],
        profiles: [
          {
            name: "Nagendra",
            age: "Adult",
            type: "Indian Rat Snake (Dhaman)",
            status: "Safely Relocated",
            story: "Rescued from a terrified residential basement where people were preparing to harm it. Safely relocated to the adjacent forest where it continues its vital ecological job controlling rodent pests.",
            badge: "Relocated Safely",
            image: "https://images.unsplash.com/photo-1531386151447-fd76ad50012f?auto=format&fit=crop&w=600&q=80"
          }
        ]
      }
    ]
  },

  impactMetrics: {
    heading: "Small Acts. Extraordinary Impact.",
    subheading: "Every number represents a beating heart saved, a belly nourished, and a life granted peace. The figures below reflect our ongoing cumulative milestones (Sample Demonstration Data).",
    stats: [
      { id: "rescued", value: 14850, label: "Animals Rescued & Safely Sheltered", suffix: "+", icon: "ambulance", color: "#173D2B" },
      { id: "treated", value: 28400, label: "Veterinary Surgeries & Medical Treatments", suffix: "+", icon: "stethoscope", color: "#526F46" },
      { id: "fed", value: 185000, label: "Wholesome Meals Distributed", suffix: "+", icon: "utensils", color: "#D9AC55" },
      { id: "campaigns", value: 350, label: "Humane Awareness Drives & School Workshops", suffix: "+", icon: "book-open", color: "#8FAF87" },
      { id: "volunteers", value: 1250, label: "Active Guardians & Volunteer Changemakers", suffix: "+", icon: "users", color: "#173D2B" }
    ],
    speciesBreakdown: [
      { species: "Community Dogs", percentage: 42, count: "6,237", color: "#173D2B" },
      { species: "Cattle & Calves", percentage: 24, count: "3,564", color: "#526F46" },
      { species: "Avian & Birds", percentage: 16, count: "2,376", color: "#D9AC55" },
      { species: "Cats & Kittens", percentage: 11, count: "1,633", color: "#8FAF87" },
      { species: "Wildlife & Others", percentage: 7, count: "1,040", color: "#A88434" }
    ],
    yearlyProgress: [
      { year: "2021", rescues: 1820, meals: 25000 },
      { year: "2022", rescues: 3100, meals: 48000 },
      { year: "2023", rescues: 4850, meals: 82000 },
      { year: "2024", rescues: 7600, meals: 124000 },
      { year: "2025", rescues: 11200, meals: 155000 },
      { year: "2026", rescues: 14850, meals: 185000 }
    ]
  },

  testimonials: [
    {
      quote: "When our community dog Bruno was struck on the highway, Vruksh's ambulance arrived in under 22 minutes. Their surgeons repaired his pelvis, and today he lives with radiant joy. They don't just treat animals—they honor their souls.",
      author: "Dr. Ananya Deshmukh",
      role: "Veterinary Biologist & Sanctuary Supporter",
      location: "Pune, Maharashtra",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
    },
    {
      quote: "Adopting our indie pup Moti through Vruksh Foundation was the most respectful, transparent, and supportive adoption process imaginable. The post-adoption guidance team called weekly to ensure Moti settled in seamlessly.",
      author: "Rajesh & Meera Kulkarni",
      role: "Adoptive Parents",
      location: "Mumbai, Maharashtra",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
    },
    {
      quote: "As a daily feeder who feeds 40 street dogs, having Vruksh support us with grain bags, sterilization drives, and summer water bowls gave our entire neighborhood community the strength to keep fighting cruelty.",
      author: "Sunita Verma",
      role: "Community Feeder & Guardian",
      location: "Satara Road",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80"
    }
  ],

  samplePledges: [
    { name: "Aarav Sharma", pledge: "I pledge to place a fresh terracotta water bowl outside my home every single day this summer.", leafType: "gold", date: "Just now" },
    { name: "Priya Menon", pledge: "I pledge to adopt my next family dog from an animal shelter instead of buying from breeders.", leafType: "emerald", date: "2 mins ago" },
    { name: "Vikram & Neha", pledge: "We pledge to sponsor the daily nutritious meals of two rescued cows at Vruksh Gaushala.", leafType: "sage", date: "15 mins ago" },
    { name: "Kabir Mehta", pledge: "I pledge to report any injured animal immediately and stay by their side until the ambulance arrives.", leafType: "gold", date: "1 hour ago" },
    { name: "Dr. Radhika Joshi", pledge: "I pledge to volunteer 4 hours every weekend at the sanctuary recovery clinic.", leafType: "emerald", date: "3 hours ago" }
  ],

  faq: [
    {
      q: "How can I report an injured animal in distress?",
      a: "Call our 24/7 Emergency Rescue Helpline at +91 98200 45678 immediately. Please share the live GPS location, a short photo/video of the injury, and stay with the animal if safe to do so until our ambulance arrives."
    },
    {
      q: "What is the process to adopt an animal from Vruksh?",
      a: "Our adoption process includes: 1) Submitting an online adoption inquiry, 2) A friendly counseling session to match the right pet to your lifestyle, 3) A welcoming visit to the sanctuary to meet your new friend, 4) Free basic vaccinations and microchipping, and 5) Continuous post-adoption behavioral guidance."
    },
    {
      q: "How are donations and sponsorships utilized?",
      a: "Every rupee received directly supports veterinary medicines, trauma surgeries, nutritious feed, ambulance fuel, and sanctuary habitat maintenance. We publish audited financial statements and quarterly impact disclosures for 100% transparency."
    },
    {
      q: "Can children and students volunteer at the sanctuary?",
      a: "Yes! We welcome youth and families for supervised weekend sanctuary visits, grooming days, fruit-chopping sessions for our herbivores, and humane education workshops. High school and college students can also earn community service certificates."
    }
  ]
};
