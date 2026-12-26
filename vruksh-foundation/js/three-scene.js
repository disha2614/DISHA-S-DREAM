/**
 * VRUKSH FOUNDATION - 3D WEBGL ENGINE & SANCTUARY ENVIRONMENT
 * Built with Three.js (Enchanted Forest, Procedural Animated Animals, God Rays, Particle Ecosystem)
 */

class Vruksh3DEnvironment {
  constructor() {
    this.container = document.getElementById('hero3DContainer');
    this.canvas = document.getElementById('hero3DCanvas');
    if (!this.canvas) return;

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.clock = new THREE.Clock();

    // Lighting & Environment
    this.ambientLight = null;
    this.sunLight = null;
    this.sunbeams = [];
    this.currentTimePreset = 'golden'; // 'golden', 'morning', 'twilight'

    // Scene Objects
    this.terrain = null;
    this.trees = [];
    this.animals = {
      deer: null,
      dog: null,
      cow: null,
      rabbit: null,
      cat: null,
      goat: null,
      birds: []
    };
    this.leavesParticleSystem = null;
    this.firefliesParticleSystem = null;
    this.pollenParticleSystem = null;

    // Camera & Interaction
    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.isOrbitMode = false;
    this.orbitControls = null;
    this.cameraDefaultPos = { x: 0, y: 5.5, z: 18 };
    this.cameraTargetLook = new THREE.Vector3(0, 3, 0);

    this.init();
  }

  init() {
    // 1. Scene
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x173d2b);
    this.scene.fog = new THREE.FogExp2(0x173d2b, 0.024);

    // 2. Camera
    const aspect = this.container.clientWidth / this.container.clientHeight;
    this.camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 1000);
    this.camera.position.set(this.cameraDefaultPos.x, this.cameraDefaultPos.y, this.cameraDefaultPos.z);
    this.camera.lookAt(this.cameraTargetLook);

    // 3. Renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if (THREE.ACESFilmicToneMapping) {
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.15;
    }

    // 4. Build Environment
    this.setupLighting();
    this.buildTerrain();
    this.buildForestCanopy();
    this.buildAnimals();
    this.buildParticles();

    // 5. Events
    window.addEventListener('resize', () => this.onWindowResize());
    window.addEventListener('mousemove', (e) => this.onMouseMove(e));
    window.addEventListener('scroll', () => this.onScroll());

    // 6. Start Loop
    this.animate();
  }

  setupLighting() {
    this.ambientLight = new THREE.AmbientLight(0x8faf87, 1.4);
    this.scene.add(this.ambientLight);

    this.sunLight = new THREE.DirectionalLight(0xd9ac55, 2.4);
    this.sunLight.position.set(22, 35, 18);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.width = 2048;
    this.sunLight.shadow.mapSize.height = 2048;
    this.sunLight.shadow.camera.near = 0.5;
    this.sunLight.shadow.camera.far = 120;
    this.sunLight.shadow.camera.left = -30;
    this.sunLight.shadow.camera.right = 30;
    this.sunLight.shadow.camera.top = 30;
    this.sunLight.shadow.camera.bottom = -30;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);

    // Soft sky hemisphere light (warm sunlight from above, forest ground bounce from below)
    this.hemiLight = new THREE.HemisphereLight(0xf8f5e9, 0x173d2b, 0.9);
    this.hemiLight.position.set(0, 40, 0);
    this.scene.add(this.hemiLight);

    // Sunbeams (volumetric cone effect)
    this.createSunbeams();
  }

  createSunbeams() {
    const beamGeo = new THREE.CylinderGeometry(0.8, 6.5, 32, 16, 1, true);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xd9ac55,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    for (let i = 0; i < 4; i++) {
      const beam = new THREE.Mesh(beamGeo, beamMat);
      beam.position.set(10 - i * 7, 16, 4 - i * 3);
      beam.rotation.z = 0.35 + (i * 0.05);
      beam.rotation.x = -0.2;
      this.scene.add(beam);
      this.sunbeams.push(beam);
    }
  }

  setTimePreset(preset) {
    this.currentTimePreset = preset;
    if (preset === 'golden') {
      // Golden Hour Sunlight
      this.scene.background = new THREE.Color(0x173d2b);
      this.scene.fog.color = new THREE.Color(0x1e4934);
      this.ambientLight.color = new THREE.Color(0x8faf87);
      this.ambientLight.intensity = 1.3;
      this.sunLight.color = new THREE.Color(0xd9ac55);
      this.sunLight.intensity = 2.4;
      this.sunLight.position.set(22, 35, 18);
      this.hemiLight.color = new THREE.Color(0xf8f5e9);
      this.hemiLight.groundColor = new THREE.Color(0x173d2b);
      this.sunbeams.forEach(b => { b.visible = true; b.material.opacity = 0.12; });
      if (this.firefliesParticleSystem) this.firefliesParticleSystem.material.opacity = 0.4;
    } else if (preset === 'morning') {
      // Morning Mist & Dew
      this.scene.background = new THREE.Color(0x2d4d3d);
      this.scene.fog.color = new THREE.Color(0x385c49);
      this.ambientLight.color = new THREE.Color(0xa7c7a0);
      this.ambientLight.intensity = 1.6;
      this.sunLight.color = new THREE.Color(0xfff3db);
      this.sunLight.intensity = 1.9;
      this.sunLight.position.set(30, 28, 10);
      this.hemiLight.color = new THREE.Color(0xe8f5e9);
      this.hemiLight.groundColor = new THREE.Color(0x234330);
      this.sunbeams.forEach(b => { b.visible = true; b.material.opacity = 0.18; });
      if (this.firefliesParticleSystem) this.firefliesParticleSystem.material.opacity = 0.2;
    } else if (preset === 'twilight') {
      // Enchanted Moonlit Twilight with Glowing Fireflies
      this.scene.background = new THREE.Color(0x0c1e15);
      this.scene.fog.color = new THREE.Color(0x0e2419);
      this.ambientLight.color = new THREE.Color(0x3e6550);
      this.ambientLight.intensity = 0.8;
      this.sunLight.color = new THREE.Color(0x8dc1b3); // Silvery moonlight
      this.sunLight.intensity = 1.1;
      this.sunLight.position.set(-18, 30, -10);
      this.hemiLight.color = new THREE.Color(0x567e6c);
      this.hemiLight.groundColor = new THREE.Color(0x09140e);
      this.sunbeams.forEach(b => { b.visible = false; });
      if (this.firefliesParticleSystem) this.firefliesParticleSystem.material.opacity = 0.95;
    }
  }

  buildTerrain() {
    // Undulating sanctuary meadow terrain
    const terrainGeo = new THREE.PlaneGeometry(80, 80, 64, 64);
    terrainGeo.rotateX(-Math.PI / 2);

    const pos = terrainGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vz = pos.getZ(i);
      // Gentle rolling hill waves + clearing in the center
      const distFromCenter = Math.sqrt(vx * vx + vz * vz);
      let elevation = Math.sin(vx * 0.12) * Math.cos(vz * 0.12) * 1.2;
      elevation += Math.sin(vx * 0.05 + 1) * Math.cos(vz * 0.05) * 2.2;
      // Flatten sanctuary central clearing where animals rest
      if (distFromCenter < 14) {
        elevation *= (distFromCenter / 14);
      }
      pos.setY(i, elevation);
    }
    terrainGeo.computeVertexNormals();

    const terrainMat = new THREE.MeshStandardMaterial({
      color: 0x244a33,
      roughness: 0.85,
      metalness: 0.08,
      flatShading: true
    });

    this.terrain = new THREE.Mesh(terrainGeo, terrainMat);
    this.terrain.receiveShadow = true;
    this.scene.add(this.terrain);

    // Natural pebble path curving through the sanctuary
    const pathGeo = new THREE.PlaneGeometry(6, 40, 16, 32);
    pathGeo.rotateX(-Math.PI / 2);
    const pathMat = new THREE.MeshStandardMaterial({
      color: 0xd9c9a5,
      roughness: 0.95,
      metalness: 0.02
    });
    const pathMesh = new THREE.Mesh(pathGeo, pathMat);
    pathMesh.position.set(-2, 0.06, 2);
    pathMesh.rotation.y = 0.22;
    pathMesh.receiveShadow = true;
    this.scene.add(pathMesh);

    // Wildflower and grass tufts scattered around
    this.scatterFoliageTufts();
  }

  scatterFoliageTufts() {
    const tuftGeo = new THREE.DodecahedronGeometry(0.35, 1);
    const flowerColors = [0xd9ac55, 0xf8f5e9, 0x8faf87, 0xe07a5f];

    for (let i = 0; i < 90; i++) {
      const color = flowerColors[i % flowerColors.length];
      const tuftMat = new THREE.MeshStandardMaterial({
        color: color,
        roughness: 0.7,
        flatShading: true
      });
      const tuft = new THREE.Mesh(tuftGeo, tuftMat);
      const angle = Math.random() * Math.PI * 2;
      const radius = 4 + Math.random() * 26;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      tuft.position.set(x, 0.25 + Math.random() * 0.3, z);
      tuft.scale.set(0.6 + Math.random() * 0.8, 0.8 + Math.random() * 1.1, 0.6 + Math.random() * 0.8);
      tuft.castShadow = true;
      tuft.receiveShadow = true;
      this.scene.add(tuft);
    }
  }

  buildForestCanopy() {
    // Create majestic ancient sanctuary trees around perimeter & back
    const treePositions = [
      { x: -16, z: -8, scale: 2.4, trunkHeight: 6.5 },
      { x: -12, z: -18, scale: 2.8, trunkHeight: 7.2 },
      { x: 14, z: -12, scale: 2.6, trunkHeight: 7.0 },
      { x: 18, z: -4, scale: 2.2, trunkHeight: 6.0 },
      { x: -22, z: 4, scale: 2.5, trunkHeight: 6.2 },
      { x: 24, z: 8, scale: 2.7, trunkHeight: 6.8 },
      { x: -6, z: -24, scale: 3.2, trunkHeight: 8.5 },
      { x: 6, z: -22, scale: 3.0, trunkHeight: 8.0 },
      { x: 0, z: -16, scale: 2.5, trunkHeight: 6.5 }
    ];

    treePositions.forEach((pos, idx) => {
      const tree = this.createAncientTree(pos.scale, pos.trunkHeight, idx);
      tree.position.set(pos.x, 0, pos.z);
      this.scene.add(tree);
      this.trees.push(tree);
    });
  }

  createAncientTree(scale = 2, trunkHeight = 6, treeIndex = 0) {
    const treeGroup = new THREE.Group();

    // Gnarled organic trunk
    const trunkMat = new THREE.MeshStandardMaterial({
      color: 0x422d1d,
      roughness: 0.95,
      metalness: 0.05,
      flatShading: true
    });
    const trunkGeo = new THREE.CylinderGeometry(0.45 * scale, 0.85 * scale, trunkHeight, 8);
    const trunk = new THREE.Mesh(trunkGeo, trunkMat);
    trunk.position.y = trunkHeight / 2;
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    treeGroup.add(trunk);

    // Multi-layered lush canopy foliage
    const canopyMat = new THREE.MeshStandardMaterial({
      color: treeIndex % 2 === 0 ? 0x245136 : 0x2d6342,
      roughness: 0.8,
      metalness: 0.05,
      flatShading: true
    });

    const numPuffs = 5;
    for (let i = 0; i < numPuffs; i++) {
      const puffGeo = new THREE.IcosahedronGeometry((1.5 + Math.random() * 0.8) * scale, 1);
      const puff = new THREE.Mesh(puffGeo, canopyMat);
      const angle = (i / numPuffs) * Math.PI * 2;
      const rad = (0.9 + Math.random() * 0.6) * scale;
      puff.position.set(
        Math.cos(angle) * rad,
        trunkHeight + (i * 0.7 * scale),
        Math.sin(angle) * rad
      );
      puff.castShadow = true;
      puff.receiveShadow = true;
      treeGroup.add(puff);
    }

    return treeGroup;
  }

  buildAnimals() {
    // 1. Rescued Forest Deer (grazing gracefully)
    this.animals.deer = this.createDeerModel();
    this.animals.deer.position.set(4.5, 0, -3.5);
    this.animals.deer.rotation.y = -0.4;
    this.scene.add(this.animals.deer);

    // 2. Rescued Golden Dog (sitting happily, tail wagging)
    this.animals.dog = this.createDogModel();
    this.animals.dog.position.set(-2.5, 0, 2.5);
    this.animals.dog.rotation.y = 0.55;
    this.scene.add(this.animals.dog);

    // 3. Rescued Cow / Calf (peacefully chewing near tree)
    this.animals.cow = this.createCowModel();
    this.animals.cow.position.set(-7.5, 0, -4.5);
    this.animals.cow.rotation.y = 0.85;
    this.scene.add(this.animals.cow);

    // 4. Playful Rabbit (near flower patch)
    this.animals.rabbit = this.createRabbitModel();
    this.animals.rabbit.position.set(1.5, 0, 4.2);
    this.animals.rabbit.rotation.y = -0.6;
    this.scene.add(this.animals.rabbit);

    // 5. Rescued Ginger Cat (curled on a log)
    this.animals.cat = this.createCatModel();
    this.animals.cat.position.set(5.5, 0, 1.8);
    this.animals.cat.rotation.y = -1.2;
    this.scene.add(this.animals.cat);

    // 6. Rescued Goat (perched near rocks)
    this.animals.goat = this.createGoatModel();
    this.animals.goat.position.set(-5.5, 0, 4.5);
    this.animals.goat.rotation.y = 0.7;
    this.scene.add(this.animals.goat);

    // 7. Rescued Flying Birds flock
    this.createBirdsFlock();
  }

  // --- PROCEDURAL ANIMAL BUILDERS ---

  createDeerModel() {
    const deer = new THREE.Group();
    const deerMat = new THREE.MeshStandardMaterial({ color: 0x9c5a31, roughness: 0.8, flatShading: true });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8f5e9, roughness: 0.8, flatShading: true });
    const antlerMat = new THREE.MeshStandardMaterial({ color: 0xd9c9a5, roughness: 0.7, flatShading: true });

    // Torso
    const bodyGeo = new THREE.BoxGeometry(1.2, 1.3, 2.4);
    const body = new THREE.Mesh(bodyGeo, deerMat);
    body.position.y = 2.4;
    body.castShadow = true;
    deer.add(body);

    // Spotted white flank patches
    const spotGeo = new THREE.BoxGeometry(0.12, 0.12, 0.12);
    for (let s = 0; s < 8; s++) {
      const spot = new THREE.Mesh(spotGeo, whiteMat);
      spot.position.set(s % 2 === 0 ? 0.62 : -0.62, 2.5 + (s * 0.08), -0.7 + (s * 0.2));
      deer.add(spot);
    }

    // 4 Slender Legs
    const legGeo = new THREE.CylinderGeometry(0.14, 0.1, 1.9, 6);
    const legPositions = [
      { x: -0.45, z: 0.8 },
      { x: 0.45, z: 0.8 },
      { x: -0.45, z: -0.8 },
      { x: 0.45, z: -0.8 }
    ];
    legPositions.forEach(p => {
      const leg = new THREE.Mesh(legGeo, deerMat);
      leg.position.set(p.x, 0.95, p.z);
      leg.castShadow = true;
      deer.add(leg);
    });

    // Neck & Head (Grazing / looking forward)
    const neck = new THREE.Group();
    neck.position.set(0, 2.7, 1.1);

    const neckMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.35, 1.3, 6), deerMat);
    neckMesh.position.set(0, 0.4, 0.25);
    neckMesh.rotation.x = 0.55;
    neckMesh.castShadow = true;
    neck.add(neckMesh);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.65, 0.9), deerMat);
    head.position.set(0, 1.0, 0.6);
    head.rotation.x = -0.2;
    head.castShadow = true;
    neck.add(head);

    // Snout
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.38, 0.55), whiteMat);
    snout.position.set(0, 0.9, 1.0);
    neck.add(snout);

    // Antlers
    [-0.22, 0.22].forEach(ax => {
      const antlerBase = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 1.1, 5), antlerMat);
      antlerBase.position.set(ax, 1.6, 0.6);
      antlerBase.rotation.z = ax > 0 ? 0.35 : -0.35;
      antlerBase.rotation.x = -0.2;
      neck.add(antlerBase);

      const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.5, 5), antlerMat);
      branch.position.set(ax * 1.6, 1.8, 0.7);
      branch.rotation.z = ax > 0 ? 0.8 : -0.8;
      neck.add(branch);
    });

    deer.add(neck);
    deer.neckRef = neck;

    // Tail
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.45, 0.2), whiteMat);
    tail.position.set(0, 2.8, -1.25);
    tail.rotation.x = -0.4;
    deer.add(tail);
    deer.tailRef = tail;

    deer.scale.set(0.9, 0.9, 0.9);
    return deer;
  }

  createDogModel() {
    const dog = new THREE.Group();
    const coatMat = new THREE.MeshStandardMaterial({ color: 0xd9ac55, roughness: 0.75, flatShading: true });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8f5e9, roughness: 0.75, flatShading: true });
    const noseMat = new THREE.MeshStandardMaterial({ color: 0x1f1f1f, roughness: 0.4 });
    const collarMat = new THREE.MeshStandardMaterial({ color: 0xe07a5f, roughness: 0.5 }); // Reflective safety collar!

    // Torso (Seated pose)
    const torso = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.3, 1.6), coatMat);
    torso.position.set(0, 1.25, 0);
    torso.rotation.x = -0.35; // angled sitting up
    torso.castShadow = true;
    dog.add(torso);

    // Chest white bib
    const chestBib = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.9, 0.1), whiteMat);
    chestBib.position.set(0, 1.35, 0.78);
    chestBib.rotation.x = -0.35;
    dog.add(chestBib);

    // Front Legs (sitting straight)
    [-0.32, 0.32].forEach(fx => {
      const fLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 1.3, 6), coatMat);
      fLeg.position.set(fx, 0.65, 0.6);
      fLeg.castShadow = true;
      dog.add(fLeg);
    });

    // Hind legs folded (sitting)
    [-0.48, 0.48].forEach(hx => {
      const hLeg = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.5, 0.8), coatMat);
      hLeg.position.set(hx, 0.35, -0.2);
      dog.add(hLeg);
    });

    // Safety Collar (representing Vruksh highway rescue collar)
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.16, 8), collarMat);
    collar.position.set(0, 2.05, 0.32);
    dog.add(collar);

    // Head & Ears
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 2.3, 0.4);

    const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.7, 0.8), coatMat);
    headMesh.castShadow = true;
    headGroup.add(headMesh);

    // Muzzle & Black Nose
    const muzzle = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.36, 0.55), whiteMat);
    muzzle.position.set(0, -0.1, 0.52);
    headGroup.add(muzzle);

    const nose = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.14), noseMat);
    nose.position.set(0, 0.02, 0.8);
    headGroup.add(nose);

    // Floppy friendly ears
    [-0.4, 0.4].forEach(ex => {
      const ear = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.55, 0.32), coatMat);
      ear.position.set(ex, 0.05, 0.05);
      ear.rotation.z = ex > 0 ? -0.25 : 0.25;
      headGroup.add(ear);
    });

    dog.add(headGroup);
    dog.headRef = headGroup;

    // Tail (wagging happy tail)
    const tailGroup = new THREE.Group();
    tailGroup.position.set(0, 0.65, -0.8);
    const tailMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.9, 6), coatMat);
    tailMesh.position.set(0, 0.4, -0.25);
    tailMesh.rotation.x = -0.7;
    tailGroup.add(tailMesh);
    dog.add(tailGroup);
    dog.tailRef = tailGroup;

    dog.scale.set(0.95, 0.95, 0.95);
    return dog;
  }

  createCowModel() {
    const cow = new THREE.Group();
    const hideMat = new THREE.MeshStandardMaterial({ color: 0xf8f5e9, roughness: 0.85, flatShading: true });
    const patchMat = new THREE.MeshStandardMaterial({ color: 0x6e432a, roughness: 0.85, flatShading: true });
    const hornMat = new THREE.MeshStandardMaterial({ color: 0x3d352e, roughness: 0.6 });
    const muzzleMat = new THREE.MeshStandardMaterial({ color: 0xdfb49e, roughness: 0.7 });

    // Sturdy Body
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.7, 3.2), hideMat);
    body.position.y = 2.1;
    body.castShadow = true;
    cow.add(body);

    // Caramel spots / patches
    const patch1 = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.9, 1.1), patchMat);
    patch1.position.set(0, 2.3, 0.4);
    cow.add(patch1);

    const patch2 = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.7, 0.8), patchMat);
    patch2.position.set(0, 2.0, -0.9);
    cow.add(patch2);

    // 4 Strong Legs
    const legGeo = new THREE.CylinderGeometry(0.22, 0.18, 1.6, 6);
    const legs = [
      { x: -0.6, z: 1.1 },
      { x: 0.6, z: 1.1 },
      { x: -0.6, z: -1.1 },
      { x: 0.6, z: -1.1 }
    ];
    legs.forEach(lp => {
      const leg = new THREE.Mesh(legGeo, hideMat);
      leg.position.set(lp.x, 0.8, lp.z);
      leg.castShadow = true;
      cow.add(leg);
    });

    // Neck & Head with gentle curved horns
    const neck = new THREE.Group();
    neck.position.set(0, 2.4, 1.6);

    const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.0, 1.2), hideMat);
    headMesh.position.set(0, 0.2, 0.5);
    neck.add(headMesh);

    // Broad gentle muzzle
    const muzzle = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.65, 0.55), muzzleMat);
    muzzle.position.set(0, -0.1, 1.15);
    neck.add(muzzle);

    // Horns
    [-0.5, 0.5].forEach(hx => {
      const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 0.65, 6), hornMat);
      horn.position.set(hx, 0.85, 0.45);
      horn.rotation.z = hx > 0 ? -0.4 : 0.4;
      horn.rotation.x = -0.3;
      neck.add(horn);
    });

    // Soft flicking ears
    [-0.55, 0.55].forEach(ex => {
      const ear = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.16, 0.22), hideMat);
      ear.position.set(ex, 0.4, 0.35);
      ear.rotation.z = ex > 0 ? -0.2 : 0.2;
      neck.add(ear);
    });

    cow.add(neck);
    cow.neckRef = neck;

    // Tail with brush tuft
    const tailGroup = new THREE.Group();
    tailGroup.position.set(0, 2.5, -1.6);
    const tailStrand = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.3, 5), hideMat);
    tailStrand.position.set(0, -0.65, -0.05);
    tailGroup.add(tailStrand);

    const tailTuft = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.4, 5), patchMat);
    tailTuft.position.set(0, -1.35, -0.05);
    tailGroup.add(tailTuft);
    cow.add(tailGroup);
    cow.tailRef = tailGroup;

    cow.scale.set(1.0, 1.0, 1.0);
    return cow;
  }

  createRabbitModel() {
    const rabbit = new THREE.Group();
    const furMat = new THREE.MeshStandardMaterial({ color: 0xf8f5e9, roughness: 0.8, flatShading: true });
    const pinkMat = new THREE.MeshStandardMaterial({ color: 0xf2b5b5, roughness: 0.7 });

    // Round Body
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.42, 8, 8), furMat);
    body.position.set(0, 0.38, 0);
    body.scale.set(1, 0.85, 1.25);
    body.castShadow = true;
    rabbit.add(body);

    // Head
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), furMat);
    head.position.set(0, 0.65, 0.32);
    head.castShadow = true;
    rabbit.add(head);

    // Pink nose
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 6), pinkMat);
    nose.position.set(0, 0.62, 0.58);
    rabbit.add(nose);

    // Long ears
    [-0.1, 0.1].forEach(earX => {
      const ear = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.52, 0.12), furMat);
      ear.position.set(earX, 1.05, 0.28);
      ear.rotation.z = earX > 0 ? -0.15 : 0.15;
      rabbit.add(ear);
    });

    // Fluffy puff tail
    const tail = new THREE.Mesh(new THREE.SphereGeometry(0.12, 6, 6), furMat);
    tail.position.set(0, 0.38, -0.48);
    rabbit.add(tail);

    rabbit.scale.set(1.2, 1.2, 1.2);
    return rabbit;
  }

  createCatModel() {
    const cat = new THREE.Group();
    const coatMat = new THREE.MeshStandardMaterial({ color: 0xd9822b, roughness: 0.75, flatShading: true });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8f5e9, roughness: 0.75 });
    const logMat = new THREE.MeshStandardMaterial({ color: 0x3d271d, roughness: 0.95 });

    // Fallen mossy log to curl upon
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.45, 2.4, 8), logMat);
    log.rotation.z = Math.PI / 2;
    log.position.set(0, 0.35, 0);
    log.castShadow = true;
    cat.add(log);

    // Curled body
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.38, 8, 8), coatMat);
    body.position.set(0.1, 0.85, 0);
    body.scale.set(1.2, 0.8, 1.4);
    body.castShadow = true;
    cat.add(body);

    // Head & Pointy Ears
    const headGroup = new THREE.Group();
    headGroup.position.set(0.1, 1.05, 0.45);

    const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), coatMat);
    headGroup.add(headMesh);

    [-0.14, 0.14].forEach(ex => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.18, 4), coatMat);
      ear.position.set(ex, 0.22, 0.02);
      headGroup.add(ear);
    });
    cat.add(headGroup);
    cat.headRef = headGroup;

    // Curling Tail
    const tail = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.05, 6, 12, Math.PI), coatMat);
    tail.position.set(0.3, 0.8, -0.45);
    tail.rotation.x = Math.PI / 2;
    cat.add(tail);

    cat.scale.set(1.1, 1.1, 1.1);
    return cat;
  }

  createGoatModel() {
    const goat = new THREE.Group();
    const coatMat = new THREE.MeshStandardMaterial({ color: 0xd9c9a5, roughness: 0.8, flatShading: true });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x4a3b32, roughness: 0.8 });
    const hornMat = new THREE.MeshStandardMaterial({ color: 0x2b221b, roughness: 0.6 });

    // Decorative rock boulder to perch on
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.9, 1), new THREE.MeshStandardMaterial({ color: 0x5a6358, roughness: 0.9 }));
    rock.position.set(0, 0.6, 0);
    rock.scale.set(1.3, 0.8, 1.1);
    rock.castShadow = true;
    goat.add(rock);

    // Body
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.95, 1.7), coatMat);
    body.position.set(0, 1.85, 0);
    body.castShadow = true;
    goat.add(body);

    // 4 Legs
    const legGeo = new THREE.CylinderGeometry(0.11, 0.09, 1.1, 6);
    [
      { x: -0.32, z: 0.6 },
      { x: 0.32, z: 0.6 },
      { x: -0.32, z: -0.6 },
      { x: 0.32, z: -0.6 }
    ].forEach(lp => {
      const leg = new THREE.Mesh(legGeo, coatMat);
      leg.position.set(lp.x, 1.25, lp.z);
      goat.add(leg);
    });

    // Neck & Head
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 2.3, 0.8);

    const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.5, 0.65), coatMat);
    headGroup.add(headMesh);

    // Curved Horns
    [-0.2, 0.2].forEach(hx => {
      const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.08, 0.6, 5), hornMat);
      horn.position.set(hx, 0.45, -0.05);
      horn.rotation.x = -0.55;
      horn.rotation.z = hx > 0 ? 0.2 : -0.2;
      headGroup.add(horn);
    });

    // Cute chin beard
    const beard = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.3, 4), darkMat);
    beard.position.set(0, -0.35, 0.25);
    beard.rotation.x = 0.3;
    headGroup.add(beard);

    goat.add(headGroup);
    goat.headRef = headGroup;

    goat.scale.set(0.95, 0.95, 0.95);
    return goat;
  }

  createBirdsFlock() {
    const birdGeo = new THREE.BufferGeometry();
    // Simple 3D stylized bird triangle wings
    const vertices = new Float32Array([
      0, 0, 0.4,    -0.8, 0.2, -0.2,   0, 0, -0.2, // Left wing
      0, 0, 0.4,    0, 0, -0.2,        0.8, 0.2, -0.2 // Right wing
    ]);
    birdGeo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
    birdGeo.computeVertexNormals();

    const birdMat = new THREE.MeshStandardMaterial({
      color: 0xf8f5e9,
      side: THREE.DoubleSide,
      roughness: 0.6
    });

    for (let i = 0; i < 9; i++) {
      const birdMesh = new THREE.Mesh(birdGeo, birdMat);
      birdMesh.scale.set(0.7, 0.7, 0.7);
      birdMesh.flightParams = {
        speed: 0.015 + Math.random() * 0.01,
        orbitRadius: 18 + Math.random() * 12,
        height: 12 + Math.random() * 8,
        angle: (i / 9) * Math.PI * 2,
        flappingSpeed: 8 + Math.random() * 4,
        wingPhase: Math.random() * Math.PI
      };
      this.scene.add(birdMesh);
      this.animals.birds.push(birdMesh);
    }
  }

  buildParticles() {
    // 1. Drifting Forest Leaves (falling & swirling)
    const leavesCount = 120;
    const leafGeo = new THREE.PlaneGeometry(0.28, 0.35);
    const leafMat = new THREE.MeshStandardMaterial({
      color: 0x8faf87,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85
    });

    const leavesInstanced = new THREE.InstancedMesh(leafGeo, leafMat, leavesCount);
    const dummy = new THREE.Object3D();
    const leafData = [];

    for (let i = 0; i < leavesCount; i++) {
      const x = (Math.random() - 0.5) * 36;
      const y = 3 + Math.random() * 18;
      const z = (Math.random() - 0.5) * 36;
      dummy.position.set(x, y, z);
      dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      dummy.updateMatrix();
      leavesInstanced.setMatrixAt(i, dummy.matrix);

      leafData.push({
        x: x,
        y: y,
        z: z,
        speedY: 0.02 + Math.random() * 0.03,
        rotSpeed: 0.02 + Math.random() * 0.03,
        driftAmp: 0.5 + Math.random() * 0.8,
        seed: Math.random() * 100
      });
    }
    leavesInstanced.instanceMatrix.needsUpdate = true;
    this.scene.add(leavesInstanced);
    this.leavesParticleSystem = { mesh: leavesInstanced, data: leafData, dummy: dummy };

    // 2. Glowing Fireflies (magical night spores)
    const fireflyCount = 160;
    const fireflyGeo = new THREE.BufferGeometry();
    const fireflyPositions = new Float32Array(fireflyCount * 3);
    const fireflySeeds = [];

    for (let i = 0; i < fireflyCount; i++) {
      fireflyPositions[i * 3] = (Math.random() - 0.5) * 32;
      fireflyPositions[i * 3 + 1] = 0.5 + Math.random() * 8;
      fireflyPositions[i * 3 + 2] = (Math.random() - 0.5) * 32;
      fireflySeeds.push(Math.random() * 100);
    }
    fireflyGeo.setAttribute('position', new THREE.BufferAttribute(fireflyPositions, 3));

    const fireflyMat = new THREE.PointsMaterial({
      color: 0xd9ac55,
      size: 0.35,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending
    });

    this.firefliesParticleSystem = new THREE.Points(fireflyGeo, fireflyMat);
    this.firefliesParticleSystem.seeds = fireflySeeds;
    this.scene.add(this.firefliesParticleSystem);
  }

  onMouseMove(e) {
    // Parallax mouse tracker (normalized -1 to 1)
    const mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    const mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    this.mouse.targetX = mouseX * 2.5;
    this.mouse.targetY = mouseY * 1.5;
  }

  onScroll() {
    const scrollY = window.scrollY;
    // As user scrolls down past hero, smoothly pull camera back / tilt gently
    if (!this.isOrbitMode) {
      const scrollProgress = Math.min(scrollY / (window.innerHeight * 0.9), 1.0);
      this.camera.position.y = this.cameraDefaultPos.y + scrollProgress * 3.2;
      this.camera.position.z = this.cameraDefaultPos.z + scrollProgress * 5.0;
    }
  }

  onWindowResize() {
    if (!this.container || !this.renderer || !this.camera) return;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  toggleOrbitControls() {
    this.isOrbitMode = !this.isOrbitMode;
    const btn = document.getElementById('explore3DModeBtn');
    if (this.isOrbitMode) {
      if (!this.orbitControls && window.THREE && window.THREE.OrbitControls) {
        this.orbitControls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.orbitControls.enableDamping = true;
        this.orbitControls.dampingFactor = 0.05;
        this.orbitControls.maxPolarAngle = Math.PI / 2 - 0.02; // prevent going underground
        this.orbitControls.minDistance = 6;
        this.orbitControls.maxDistance = 35;
        this.orbitControls.target.set(0, 2.5, 0);
      }
      if (this.orbitControls) this.orbitControls.enabled = true;
      if (btn) {
        btn.classList.add('active');
        btn.innerHTML = '<i class="fas fa-eye"></i><span>Exit 3D Orbit Mode</span>';
      }
    } else {
      if (this.orbitControls) this.orbitControls.enabled = false;
      this.camera.position.set(this.cameraDefaultPos.x, this.cameraDefaultPos.y, this.cameraDefaultPos.z);
      this.camera.lookAt(this.cameraTargetLook);
      if (btn) {
        btn.classList.remove('active');
        btn.innerHTML = '<i class="fas fa-cube"></i><span>Explore Sanctuary in 3D</span>';
      }
    }
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    const delta = this.clock.getDelta();
    const elapsed = this.clock.getElapsedTime();

    // 1. Camera Parallax when not in 360 orbit mode
    if (!this.isOrbitMode) {
      this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.04;
      this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.04;

      this.camera.position.x = this.cameraDefaultPos.x + this.mouse.x;
      this.camera.position.y = this.cameraDefaultPos.y + this.mouse.y;
      this.camera.lookAt(this.cameraTargetLook.x + this.mouse.x * 0.3, this.cameraTargetLook.y, this.cameraTargetLook.z);
    } else if (this.orbitControls) {
      this.orbitControls.update();
    }

    // 2. Animate Trees swaying in breeze
    this.trees.forEach((tree, idx) => {
      tree.rotation.z = Math.sin(elapsed * 0.8 + idx) * 0.015;
    });

    // 3. Animate Animals Naturally
    // Deer: Gentle breathing, head looking around, grazing
    if (this.animals.deer && this.animals.deer.neckRef) {
      this.animals.deer.neckRef.rotation.x = Math.sin(elapsed * 0.9) * 0.08 + 0.1;
      this.animals.deer.neckRef.rotation.y = Math.cos(elapsed * 0.4) * 0.15;
      if (this.animals.deer.tailRef) {
        this.animals.deer.tailRef.rotation.y = Math.sin(elapsed * 2.5) * 0.15;
      }
    }

    // Dog: Tail wagging happily, head alert
    if (this.animals.dog) {
      if (this.animals.dog.tailRef) {
        this.animals.dog.tailRef.rotation.y = Math.sin(elapsed * 12.0) * 0.45;
      }
      if (this.animals.dog.headRef) {
        this.animals.dog.headRef.rotation.y = Math.sin(elapsed * 1.2) * 0.25;
        this.animals.dog.headRef.rotation.x = Math.sin(elapsed * 0.8) * 0.08;
      }
    }

    // Cow: Peaceful chewing, tail flick
    if (this.animals.cow) {
      if (this.animals.cow.neckRef) {
        this.animals.cow.neckRef.rotation.z = Math.sin(elapsed * 4.0) * 0.04; // chewing jaw rhythm
        this.animals.cow.neckRef.rotation.x = Math.sin(elapsed * 0.6) * 0.05;
      }
      if (this.animals.cow.tailRef) {
        this.animals.cow.tailRef.rotation.z = Math.sin(elapsed * 1.8) * 0.3;
      }
    }

    // Rabbit: Twitching nose and occasional hop
    if (this.animals.rabbit) {
      const hopCycle = Math.sin(elapsed * 2.5);
      if (hopCycle > 0.85) {
        this.animals.rabbit.position.y = (hopCycle - 0.85) * 1.5;
      } else {
        this.animals.rabbit.position.y = 0;
      }
      this.animals.rabbit.rotation.y = -0.6 + Math.sin(elapsed * 1.5) * 0.12;
    }

    // Cat: Gentle breathing chest expansion
    if (this.animals.cat && this.animals.cat.headRef) {
      this.animals.cat.headRef.rotation.y = Math.sin(elapsed * 0.5) * 0.12;
    }

    // Goat: Turning head to survey sanctuary
    if (this.animals.goat && this.animals.goat.headRef) {
      this.animals.goat.headRef.rotation.y = Math.cos(elapsed * 0.7) * 0.22;
    }

    // Birds: Graceful flocking flight over tree canopy
    this.animals.birds.forEach(bird => {
      const p = bird.flightParams;
      p.angle += p.speed;
      bird.position.x = Math.cos(p.angle) * p.orbitRadius;
      bird.position.z = Math.sin(p.angle) * p.orbitRadius - 6;
      bird.position.y = p.height + Math.sin(elapsed + p.angle) * 1.5;

      // Face flight direction
      bird.rotation.y = -p.angle + Math.PI / 2;
      // Wing flapping animation
      bird.rotation.z = Math.sin(elapsed * p.flappingSpeed + p.wingPhase) * 0.25;
    });

    // 4. Animate Drifting Falling Leaves
    if (this.leavesParticleSystem) {
      const { mesh, data, dummy } = this.leavesParticleSystem;
      for (let i = 0; i < data.length; i++) {
        const d = data[i];
        d.y -= d.speedY;
        d.x += Math.sin(elapsed + d.seed) * 0.015;
        d.z += Math.cos(elapsed * 0.8 + d.seed) * 0.012;

        if (d.y < 0.2) {
          d.y = 16 + Math.random() * 4;
          d.x = (Math.random() - 0.5) * 36;
          d.z = (Math.random() - 0.5) * 36;
        }

        dummy.position.set(d.x, d.y, d.z);
        dummy.rotation.x += d.rotSpeed;
        dummy.rotation.y += d.rotSpeed * 0.8;
        dummy.rotation.z += d.rotSpeed * 1.2;
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }

    // 5. Animate Glowing Fireflies
    if (this.firefliesParticleSystem) {
      const positions = this.firefliesParticleSystem.geometry.attributes.position.array;
      const seeds = this.firefliesParticleSystem.seeds;
      for (let i = 0; i < seeds.length; i++) {
        const s = seeds[i];
        positions[i * 3] += Math.sin(elapsed * 0.8 + s) * 0.014;
        positions[i * 3 + 1] += Math.cos(elapsed * 1.1 + s) * 0.01;
        positions[i * 3 + 2] += Math.sin(elapsed * 0.6 + s * 2) * 0.014;
      }
      this.firefliesParticleSystem.geometry.attributes.position.needsUpdate = true;
    }

    // 6. Animate Sunbeams shimmer
    this.sunbeams.forEach((beam, idx) => {
      beam.rotation.y = elapsed * 0.02 + (idx * 0.5);
    });

    this.renderer.render(this.scene, this.camera);
  }
}

// -------------------------------------------------------------
// DEDICATED 3D ANIMAL INSPECTOR (FOR "MEET THE ANIMALS" SECTION)
// -------------------------------------------------------------
class Animal3DInspector {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;

    this.scene = new THREE.Scene();
    this.scene.background = null;

    const aspect = this.canvas.clientWidth / this.canvas.clientHeight || 1;
    this.camera = new THREE.PerspectiveCamera(40, aspect, 0.1, 100);
    this.camera.position.set(0, 1.8, 6.2);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true
    });
    this.renderer.setSize(this.canvas.clientWidth, this.canvas.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const amb = new THREE.AmbientLight(0xf8f5e9, 1.6);
    this.scene.add(amb);

    const dir = new THREE.DirectionalLight(0xd9ac55, 2.0);
    dir.position.set(5, 8, 5);
    this.scene.add(dir);

    this.currentModelGroup = new THREE.Group();
    this.scene.add(this.currentModelGroup);

    this.clock = new THREE.Clock();
    this.isDragging = false;
    this.previousMousePosition = { x: 0, y: 0 };
    this.autoRotate = true;

    this.bindEvents();
    this.loadSpecies('dogs');
    this.animate();
  }

  bindEvents() {
    this.canvas.addEventListener('mousedown', (e) => {
      this.isDragging = true;
      this.autoRotate = false;
      this.previousMousePosition = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('mouseup', () => {
      this.isDragging = false;
    });

    this.canvas.addEventListener('mousemove', (e) => {
      if (!this.isDragging) return;
      const deltaX = e.clientX - this.previousMousePosition.x;
      const deltaY = e.clientY - this.previousMousePosition.y;
      this.currentModelGroup.rotation.y += deltaX * 0.01;
      this.currentModelGroup.rotation.x += deltaY * 0.005;
      this.previousMousePosition = { x: e.clientX, y: e.clientY };
    });

    // Touch support
    this.canvas.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        this.isDragging = true;
        this.autoRotate = false;
        this.previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    });

    this.canvas.addEventListener('touchmove', (e) => {
      if (!this.isDragging || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - this.previousMousePosition.x;
      this.currentModelGroup.rotation.y += deltaX * 0.01;
      this.previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    });

    this.canvas.addEventListener('touchend', () => {
      this.isDragging = false;
    });
  }

  loadSpecies(speciesId) {
    // Clear old model
    while (this.currentModelGroup.children.length > 0) {
      this.currentModelGroup.remove(this.currentModelGroup.children[0]);
    }

    this.currentModelGroup.rotation.set(0, 0, 0);

    // Create 3D pedestal
    const pedestalGeo = new THREE.CylinderGeometry(1.8, 2.0, 0.35, 32);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x173d2b,
      roughness: 0.6,
      metalness: 0.2
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.y = -0.18;
    this.currentModelGroup.add(pedestal);

    // Gold decorative rim
    const rimGeo = new THREE.TorusGeometry(1.9, 0.05, 12, 32);
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xd9ac55, metalness: 0.8, roughness: 0.3 });
    const rim = new THREE.Mesh(rimGeo, rimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0;
    this.currentModelGroup.add(rim);

    // Instantiating species model
    const env = window.vruksh3D;
    let model = null;
    if (speciesId === 'dogs' && env) model = env.createDogModel();
    else if (speciesId === 'cats' && env) model = env.createCatModel();
    else if (speciesId === 'cows' && env) model = env.createCowModel();
    else if (speciesId === 'goats' && env) model = env.createGoatModel();
    else if (speciesId === 'deer' && env) model = env.createDeerModel();
    else if (speciesId === 'rabbits' && env) model = env.createRabbitModel();
    else if (speciesId === 'birds') {
      model = new THREE.Group();
      const birdGeo = new THREE.IcosahedronGeometry(0.5, 1);
      const bMat = new THREE.MeshStandardMaterial({ color: 0x8faf87, flatShading: true });
      const bMesh = new THREE.Mesh(birdGeo, bMat);
      bMesh.position.y = 0.8;
      model.add(bMesh);
      // Wings
      [-0.6, 0.6].forEach(wx => {
        const wing = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.08, 0.4), bMat);
        wing.position.set(wx, 0.8, 0);
        wing.rotation.z = wx > 0 ? -0.2 : 0.2;
        model.add(wing);
      });
    } else {
      // Fallback
      if (env) model = env.createDogModel();
    }

    if (model) {
      model.position.y = 0;
      this.currentModelGroup.add(model);
      this.activeModel = model;
    }
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    const delta = this.clock.getDelta();
    const elapsed = this.clock.getElapsedTime();

    if (this.autoRotate) {
      this.currentModelGroup.rotation.y += delta * 0.35;
    }

    this.renderer.render(this.scene, this.camera);
  }
}

// Global initialization
window.addEventListener('DOMContentLoaded', () => {
  if (typeof THREE !== 'undefined') {
    window.vruksh3D = new Vruksh3DEnvironment();
    window.animalInspector = new Animal3DInspector('animal3DCanvas');
  }
});
