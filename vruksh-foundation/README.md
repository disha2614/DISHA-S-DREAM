# VRUKSH FOUNDATION – EMPATHY INTO ACTION
### Visually Stunning, Highly Innovative 3D Animal Welfare NGO Web Platform

> **Concept:** *"A World Where Every Life Matters."*  
> **Tagline:** *"Empathy Into Action."*

---

## 🌿 Overview

**VRUKSH FOUNDATION** is an animal welfare initiative crafted with an international-grade digital experience. Designed around an enchanted green forest and peaceful sanctuary theme, it showcases realistic procedural 3D animals, volumetric sunbeams, particle leaves, fireflies, an interactive Web Audio nature soundscape, and comprehensive operational portals for rescues, medical care, community feeding, and adoption.

---

## 🎨 Color Palette & Aesthetic Direction

| Element | Color Code | Swatch & Usage |
| :--- | :--- | :--- |
| **Deep Forest Green** | `#173D2B` | Primary branding, deep forest ambiance, footer, key accents |
| **Sage Green** | `#8FAF87` | Gentle flora tones, subheadings, soft badges |
| **Earthy Green** | `#526F46` | Secondary buttons, value pillars, solution badges |
| **Warm Ivory** | `#F8F5E9` | Background canvas, high-legibility cards, modal backdrops |
| **Natural Beige** | `#D9C9A5` | Pebble pathways, neutral framing, border accents |
| **Golden Sunlight** | `#D9AC55` | Sunbeams, primary CTA buttons, milestone highlights, fireflies |

---

## ✨ Key Features & Technical Highlights

### 1. Immersive 3D Sanctuary Hero Section
- **Three.js WebGL Engine:** Dynamic forest clearing with undulating rolling meadow terrain, ancient trees with wind-swayed canopies, and volumetric sunbeams.
- **Procedural Animated 3D Animals:**
  - **Spotted Forest Deer:** Grazing head movement, ear twitches, majestic antlers.
  - **Rescued Golden Dog:** Wagging tail, seated pose, reflective safety collar, attentive gaze.
  - **Sanctuary Cow & Calf:** Gentle chewing animation, caramel patches, tail flick.
  - **Playful White Rabbit:** Twitching nose and hops across the wildflower patch.
  - **Ginger Rescued Cat:** Curled contentedly on a mossy fallen log with gentle breathing.
  - **Mountain Goat:** Perched proudly atop a stone boulder surveying the sanctuary.
  - **Flying Birds Flock:** Coordinated wing-flapping formation across the canopy.
- **Atmospheric Particle Ecosystem:**
  - 120+ drifting forest leaves swirling in the wind.
  - 160+ glowing fireflies pulsating with gentle light.
- **Interactive Camera Modes:**
  - Natural mouse parallax tracking.
  - **3D Orbit Exploration Mode:** Click *"Explore Sanctuary in 3D"* to rotate, pan, and zoom anywhere in the sanctuary!
  - **Time of Day Atmosphere Switcher:**
    - *Golden Hour Sunlight* (Warm sunbeams, lush emerald shadows)
    - *Morning Dew* (Sage mist, crisp morning ambience)
    - *Twilight & Fireflies* (Deep moonlit forest, glowing night fireflies)

### 2. Synthesized Web Audio Nature Soundscape
- Built with **100% self-contained Web Audio API synthesis** (zero external MP3 files needed).
- Produces organic forest breezes (filtered pink noise + LFO modulation), random realistic bird song sequences, and peaceful harmonic solfeggio chimes.
- Toggle anytime via the sound equalizer button in the header.

### 3. Storytelling: About Vruksh Foundation
- **Heading:** *"Rooted in Compassion. Growing Through Kindness."*
- Story of 'Vruksh' (the sheltering banyan tree under which all beings find peace).
- Interactive tabs for **Our Vision**, **Our Mission**, and **Our Core Values**.
- Animated milestone counters for animals rescued, treated, and fed.

### 4. Six Interactive Service Cards (3D Tilt & Modals)
1. **Animal Rescue & Emergency Response:** 24/7 rapid dispatch helpline, specialized hydraulic ambulances.
2. **Animal Treatment & Medical Care:** Veterinary hospital, orthopedic surgeries, hydrotherapy, ABC sterilization.
3. **Animal Food Drives & Nutrition:** Daily khichdi & fodder routes, support for community feeders.
4. **Animal Awareness & Humane Education:** 'Young Guardians' school curriculum, anti-cruelty legal workshops.
5. **Adoption & Foster Network:** Ethical matching, Indie advocacy, veterinary vetting, lifelong guidance.
6. **Animal Protection & Community Outreach:** Feeder protection cards, conflict mediation, neighborhood wardens.
- Each card features realistic 3D tilt on hover and opens a deep-dive operational modal.

### 5. "Every Soul Has a Story" – Interactive 3D Animal World
- 8 animal categories: **Dogs, Cats, Cows, Goats, Deer, Rabbits, Birds, Rescued Wildlife**.
- **Interactive 3D Animal Inspector:** 360-degree drag-to-rotate 3D model viewer on a marble-and-gold pedestal.
- Deep breakdown of species-specific challenges, how Vruksh intervenes, and heartwarming real rescue stories (Bruno, Kamla, Luna, Garuda, etc.).

### 6. Join the Movement – Participation Hub
- 4 interactive pathways:
  1. *Become a Volunteer*
  2. *Feed an Animal*
  3. *Sponsor an Animal*
  4. *Become a Donor*
- Functional enquiry form with field validation and heartwarming confirmation screens.
- **Zero fake transactions:** Clearly labeled as an enquiry and pledge system.

### 7. Our Impact Dashboard
- **Heading:** *"Small Acts. Extraordinary Impact."*
- Animated counters: 14,850+ Rescued, 28,400+ Treated, 185,000+ Meals, 350+ Drives, 1,250+ Volunteers.
- Interactive species care breakdown bars.
- 2021–2026 rescue milestone growth visualizer.

### 8. The Vruksh Pledge Tree (Interactive Tree of Compassion)
- A digital canvas-rendered living tree.
- Visitors choose a leaf color (Golden Sunlight, Deep Emerald, Sage Peace), write their pledge, and watch it flutter onto the branches in real-time.
- Displays a live feed of community promises of animal kindness.

### 9. 24/7 Emergency SOS Animal Rescue System
- Persistent floating emergency action button with glowing pulse animation.
- Instant incident report modal with direct helpline (`+91 98200 45678`).

---

## 🚀 How to Run the Website

### Option 1: Direct Browser Launch (Easiest)
Simply double-click or open `index.html` in any modern web browser (Google Chrome, Microsoft Edge, Opera GX, Mozilla Firefox, or Brave):
```powershell
# Open directly in Windows default browser
Start-Process "C:\Users\Disha Jain\.gemini\antigravity\scratch\vruksh-foundation\index.html"
```

### Option 2: Run with any local server
```powershell
# Using Python
cd "C:\Users\Disha Jain\.gemini\antigravity\scratch\vruksh-foundation"
python -m http.server 3000

# Or using npx serve (if Node is installed)
npx serve .
```

---

## 📁 Project Structure

```
vruksh-foundation/
├── index.html              # Main HTML5 semantic architecture & layout
├── README.md               # Project documentation & instructions
├── css/
│   └── style.css           # Custom CSS, color palette variables, 3D transforms, responsive layouts
├── js/
│   ├── data.js             # Comprehensive foundation data, rescue stories, services, metrics
│   ├── audio-ambience.js   # Web Audio API nature soundscape synthesizer (birds, breeze, chimes)
│   ├── three-scene.js      # Three.js 3D enchanted forest, procedural animals, god rays & inspector
│   └── app.js              # Application logic, counters, tabs, pledge tree, forms, modals
└── assets/                 # Directory for local media and custom brand assets
```

---

## 💡 Setting Active Workspace Recommendation
To work on this project seamlessly inside your Antigravity IDE, recommend setting the active workspace to:
`C:\Users\Disha Jain\.gemini\antigravity\scratch\vruksh-foundation`
