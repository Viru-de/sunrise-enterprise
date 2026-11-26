import * as THREE from 'three';
import type { Tool3DModelId } from '../data/catalog';

export interface ToolHotspot {
  id: string;
  label: string;
  detail: string;
  position: THREE.Vector3;
}

export interface Tool3DMetadata {
  id: Tool3DModelId;
  title: string;
  category: string;
  productSlug: string;
  categorySlug: string;
  referenceImage: string;
  summary: string;
}

export const TOOL_3D_CATALOG: Tool3DMetadata[] = [
  {
    id: 'micrometer',
    title: 'Outside Micrometer (0–25 mm)',
    category: 'Precision Measuring Instruments',
    productSlug: 'outside-micrometers',
    categorySlug: 'precision-measuring-instruments',
    referenceImage: '/assets/sunrise/Images_002_292_543-683.webp',
    summary: 'Hardened carbide measuring faces, precision spindle screw, satin-chrome graduated sleeve, and ratchet stop.',
  },
  {
    id: 'caliper',
    title: 'Vernier Caliper (150 mm)',
    category: 'Precision Measuring Instruments',
    productSlug: 'vernier-and-digital-calipers',
    categorySlug: 'precision-measuring-instruments',
    referenceImage: '/assets/sunrise/new-scaled.webp',
    summary: 'Hardened stainless beam with millimeter graduations, external/internal jaws, thumb roller, and depth rod.',
  },
  {
    id: 'dial-indicator',
    title: 'Plunger Dial Indicator',
    category: 'Precision Measuring Instruments',
    productSlug: 'dial-and-lever-dial-gauges',
    categorySlug: 'precision-measuring-instruments',
    referenceImage: '/assets/sunrise/Flexi_Universal_Magnetic_Stand.webp',
    summary: 'Anodized bezel ring, 0–100 high-contrast dial scale, glass crystal, mounting stem, and carbide contact point.',
  },
  {
    id: 'end-mill',
    title: '4-Flute Solid Carbide End Mill',
    category: 'Carbide Cutting Tools',
    productSlug: 'solid-carbide-endmills',
    categorySlug: 'carbide-cutting-tools',
    referenceImage: '/assets/sunrise/Carbide-end-mills.webp',
    summary: 'Precision cylindrical shank with 4 helical cutting flutes and TiAlN-style bronze wear coating.',
  },
  {
    id: 'thread-gauge',
    title: 'Go / No-Go Thread Plug Gauge',
    category: 'Inspection Thread & Plain Gauges',
    productSlug: 'thread-plug-and-ring-gauges',
    categorySlug: 'inspection-thread-plain-gauges',
    referenceImage: '/assets/sunrise/thread-plug-ring-gauges_10770193_250x250.webp',
    summary: 'Double-ended anodized hexagonal handle with precision-ground Go and No-Go threaded gauging members.',
  },
];

function configureColorTexture(canvas: HTMLCanvasElement, maxAnisotropy: number): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(maxAnisotropy || 4, 8);
  tex.needsUpdate = true;
  return tex;
}

function createDialFaceTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 512, 512);

  const cx = 256;
  const cy = 256;

  // Outer dial ring
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 228, 0, Math.PI * 2);
  ctx.stroke();

  // 100 graduations
  for (let i = 0; i < 100; i++) {
    const angle = (i / 100) * Math.PI * 2 - Math.PI / 2;
    const isMajor = i % 10 === 0;
    const isMid = i % 5 === 0;
    const rOuter = 220;
    const rInner = isMajor ? 184 : isMid ? 198 : 208;

    ctx.strokeStyle = isMajor ? '#0f172a' : '#475569';
    ctx.lineWidth = isMajor ? 3.5 : isMid ? 2 : 1.2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * rInner, cy + Math.sin(angle) * rInner);
    ctx.lineTo(cx + Math.cos(angle) * rOuter, cy + Math.sin(angle) * rOuter);
    ctx.stroke();

    if (isMajor) {
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 26px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(i), cx + Math.cos(angle) * 156, cy + Math.sin(angle) * 156);
    }
  }

  // Secondary inner revolution counter ring
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy - 58, 42, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 18px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('0.01 mm', cx, cy + 88);
  ctx.fillStyle = '#475569';
  ctx.font = '14px sans-serif';
  ctx.fillText('PRECISION METRIC', cx, cy + 114);

  return configureColorTexture(canvas, maxAnisotropy);
}

function createRulerScaleTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#d7dde5';
  ctx.fillRect(0, 0, 1024, 128);

  // Subtle brushed metal lines
  for (let y = 0; y < 128; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.03)';
    ctx.fillRect(0, y, 1024, 1);
  }

  const startX = 72;
  const totalMm = 150;
  const pxPerMm = 5.9;

  for (let mm = 0; mm <= totalMm; mm++) {
    const x = startX + mm * pxPerMm;
    const isCm = mm % 10 === 0;
    const isFive = mm % 5 === 0;
    const tickH = isCm ? 38 : isFive ? 26 : 16;

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = isCm ? 2.4 : 1.3;
    ctx.beginPath();
    ctx.moveTo(x, 128);
    ctx.lineTo(x, 128 - tickH);
    ctx.stroke();

    if (isCm) {
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 18px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(String(mm), x, 72);
    }
  }

  return configureColorTexture(canvas, maxAnisotropy);
}

function createThimbleScaleTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#d5dbe3';
  ctx.fillRect(0, 0, 512, 256);

  for (let i = 0; i < 50; i++) {
    const y = (i / 50) * 256;
    const isMajor = i % 5 === 0;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = isMajor ? 2.5 : 1.2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(isMajor ? 140 : 84, y);
    ctx.stroke();

    if (isMajor) {
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 20px monospace';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(i), 156, y);
    }
  }

  return configureColorTexture(canvas, maxAnisotropy);
}

function createKnurlBumpTexture(): THREE.DataTexture {
  const size = 64;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const d1 = Math.sin((x + y) * 0.8);
      const d2 = Math.sin((x - y) * 0.8);
      const v = Math.floor(128 + 60 * d1 * d2);
      data[idx] = v;
      data[idx + 1] = v;
      data[idx + 2] = v;
      data[idx + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 2);
  tex.needsUpdate = true;
  return tex;
}

export interface BuiltToolModel {
  group: THREE.Group;
  hotspots: ToolHotspot[];
  disposables: Array<{ dispose: () => void }>;
}

function makeMaterials(maxAnisotropy: number) {
  const knurlBump = createKnurlBumpTexture();
  const satinSteel = new THREE.MeshStandardMaterial({
    color: 0xd4dbe3,
    metalness: 0.85,
    roughness: 0.26,
  });
  const polishedChrome = new THREE.MeshPhysicalMaterial({
    color: 0xeef2f7,
    metalness: 0.96,
    roughness: 0.1,
    clearcoat: 0.4,
  });
  const knurledChrome = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    metalness: 0.85,
    roughness: 0.42,
    bumpMap: knurlBump,
    bumpScale: 0.025,
  });
  const enamelBlue = new THREE.MeshPhysicalMaterial({
    color: 0x164e87,
    metalness: 0.35,
    roughness: 0.32,
    clearcoat: 0.65,
    clearcoatRoughness: 0.2,
  });
  const darkAnodized = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.72,
    roughness: 0.35,
  });
  const carbideMat = new THREE.MeshStandardMaterial({
    color: 0x3b4252,
    metalness: 0.92,
    roughness: 0.18,
  });
  const tialnBronze = new THREE.MeshPhysicalMaterial({
    color: 0xb88642,
    metalness: 0.92,
    roughness: 0.18,
    clearcoat: 0.35,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd4a64a,
    metalness: 0.88,
    roughness: 0.22,
  });
  const redAccent = new THREE.MeshStandardMaterial({
    color: 0xc22727,
    metalness: 0.45,
    roughness: 0.38,
  });
  const greenAccent = new THREE.MeshStandardMaterial({
    color: 0x0f766e,
    metalness: 0.45,
    roughness: 0.38,
  });

  const disposables: Array<{ dispose: () => void }> = [
    knurlBump,
    satinSteel,
    polishedChrome,
    knurledChrome,
    enamelBlue,
    darkAnodized,
    carbideMat,
    tialnBronze,
    brassMat,
    redAccent,
    greenAccent,
  ];

  return {
    satinSteel,
    polishedChrome,
    knurledChrome,
    enamelBlue,
    darkAnodized,
    carbideMat,
    tialnBronze,
    brassMat,
    redAccent,
    greenAccent,
    maxAnisotropy,
    disposables,
  };
}

function registerPart(mesh: THREE.Object3D, explodeOffset: [number, number, number]) {
  mesh.userData.basePos = mesh.position.clone();
  mesh.userData.explodeOffset = new THREE.Vector3(...explodeOffset);
  mesh.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

export function buildToolModel(id: Tool3DModelId, maxAnisotropy: number): BuiltToolModel {
  const mats = makeMaterials(maxAnisotropy);
  const group = new THREE.Group();
  const hotspots: ToolHotspot[] = [];
  const d = mats.disposables;

  if (id === 'micrometer') {
    // C-Frame using ExtrudeGeometry
    const frameShape = new THREE.Shape();
    frameShape.absarc(-0.9, 0, 1.35, Math.PI * 0.52, Math.PI * 1.48, false);
    frameShape.lineTo(-0.55, -1.08);
    frameShape.absarc(-0.9, 0, 0.92, Math.PI * 1.44, Math.PI * 0.56, true);
    frameShape.closePath();

    const frameGeo = new THREE.ExtrudeGeometry(frameShape, {
      depth: 0.24,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 3,
    });
    frameGeo.translate(0, 0, -0.12);
    d.push(frameGeo);
    const frameMesh = new THREE.Mesh(frameGeo, mats.enamelBlue);
    registerPart(frameMesh, [0, -0.22, 0]);
    group.add(frameMesh);

    // Anvil + Carbide Face (Left)
    const anvilGroup = new THREE.Group();
    const anvilBody = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.34, 28), mats.polishedChrome);
    anvilBody.rotation.z = Math.PI / 2;
    anvilBody.position.set(-1.32, 0.72, 0);
    const anvilTip = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 24), mats.carbideMat);
    anvilTip.rotation.z = Math.PI / 2;
    anvilTip.position.set(-1.12, 0.72, 0);
    d.push(anvilBody.geometry, anvilTip.geometry);
    anvilGroup.add(anvilBody, anvilTip);
    registerPart(anvilGroup, [-0.55, 0, 0]);
    group.add(anvilGroup);

    // Frame boss & Spindle Lock Nut
    const bossGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.42, 28);
    const bossMesh = new THREE.Mesh(bossGeo, mats.polishedChrome);
    bossMesh.rotation.z = Math.PI / 2;
    bossMesh.position.set(-0.28, 0.72, 0);
    const lockLever = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.32, 0.08), mats.darkAnodized);
    lockLever.position.set(-0.28, 0.95, 0.12);
    d.push(bossGeo, lockLever.geometry);
    const bossGroup = new THREE.Group();
    bossGroup.add(bossMesh, lockLever);
    registerPart(bossGroup, [0, 0.28, 0]);
    group.add(bossGroup);

    // Measuring Spindle
    const spindleGroup = new THREE.Group();
    const spindleShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 1.45, 28), mats.polishedChrome);
    spindleShaft.rotation.z = Math.PI / 2;
    spindleShaft.position.set(-0.18, 0.72, 0);
    const spindleFace = new THREE.Mesh(new THREE.CylinderGeometry(0.108, 0.108, 0.06, 24), mats.carbideMat);
    spindleFace.rotation.z = Math.PI / 2;
    spindleFace.position.set(-0.92, 0.72, 0);
    d.push(spindleShaft.geometry, spindleFace.geometry);
    spindleGroup.add(spindleShaft, spindleFace);
    registerPart(spindleGroup, [0.45, 0, 0]);
    group.add(spindleGroup);

    // Graduated Sleeve
    const sleeveTex = createThimbleScaleTexture(mats.maxAnisotropy);
    const sleeveMat = new THREE.MeshStandardMaterial({ map: sleeveTex, metalness: 0.75, roughness: 0.3 });
    const sleeveGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.92, 32);
    d.push(sleeveTex, sleeveMat, sleeveGeo);
    const sleeveMesh = new THREE.Mesh(sleeveGeo, sleeveMat);
    sleeveMesh.rotation.z = Math.PI / 2;
    sleeveMesh.position.set(0.4, 0.72, 0);
    registerPart(sleeveMesh, [0.85, 0, 0]);
    group.add(sleeveMesh);

    // Rotating Knurled Thimble
    const thimbleGroup = new THREE.Group();
    const thimbleTaper = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.26, 0.28, 32), mats.satinSteel);
    thimbleTaper.rotation.z = Math.PI / 2;
    thimbleTaper.position.set(0.95, 0.72, 0);
    const thimbleBody = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.85, 32), mats.knurledChrome);
    thimbleBody.rotation.z = Math.PI / 2;
    thimbleBody.position.set(1.5, 0.72, 0);
    d.push(thimbleTaper.geometry, thimbleBody.geometry);
    thimbleGroup.add(thimbleTaper, thimbleBody);
    registerPart(thimbleGroup, [1.45, 0, 0]);
    group.add(thimbleGroup);

    // Ratchet Stop Cap
    const ratchetGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.42, 28);
    d.push(ratchetGeo);
    const ratchetMesh = new THREE.Mesh(ratchetGeo, mats.knurledChrome);
    ratchetMesh.rotation.z = Math.PI / 2;
    ratchetMesh.position.set(2.12, 0.72, 0);
    registerPart(ratchetMesh, [2.05, 0, 0]);
    group.add(ratchetMesh);

    group.position.set(-0.25, -0.05, 0);

    hotspots.push(
      { id: 'anvil', label: 'Carbide Measuring Faces', detail: 'Hardened precision-lapped anvil & spindle tips', position: new THREE.Vector3(-1.05, 0.88, 0.15) },
      { id: 'frame', label: 'Insulated C-Frame', detail: 'Rigid forged steel frame resisting thermal hand transfer', position: new THREE.Vector3(-1.35, -0.45, 0.2) },
      { id: 'sleeve', label: 'Graduated Sleeve & Thimble', detail: '0.01 mm metric vernier graduation barrel', position: new THREE.Vector3(1.15, 0.95, 0.2) },
      { id: 'ratchet', label: 'Ratchet Stop', detail: 'Ensures uniform measuring force across operators', position: new THREE.Vector3(2.12, 0.9, 0.1) }
    );
  } else if (id === 'caliper') {
    const scaleTex = createRulerScaleTexture(mats.maxAnisotropy);
    const beamMat = new THREE.MeshStandardMaterial({ map: scaleTex, metalness: 0.8, roughness: 0.26 });
    d.push(scaleTex, beamMat);

    // Main graduated beam
    const beamGeo = new THREE.BoxGeometry(4.2, 0.38, 0.08);
    d.push(beamGeo);
    const beam = new THREE.Mesh(beamGeo, [mats.satinSteel, mats.satinSteel, mats.satinSteel, mats.satinSteel, beamMat, mats.satinSteel]);
    registerPart(beam, [0, 0, 0]);
    group.add(beam);

    // Fixed jaws (Left)
    const jawShape = new THREE.Shape();
    jawShape.moveTo(0, 0);
    jawShape.lineTo(0.42, 0);
    jawShape.lineTo(0.42, -0.82);
    jawShape.lineTo(0.14, -1.18);
    jawShape.lineTo(0, -1.18);
    jawShape.closePath();

    const fixedLowerGeo = new THREE.ExtrudeGeometry(jawShape, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2 });
    fixedLowerGeo.translate(-2.1, -0.18, -0.04);
    const fixedUpperShape = new THREE.Shape();
    fixedUpperShape.moveTo(0, 0);
    fixedUpperShape.lineTo(0.28, 0);
    fixedUpperShape.lineTo(0.06, 0.55);
    fixedUpperShape.lineTo(0, 0.55);
    fixedUpperShape.closePath();
    const fixedUpperGeo = new THREE.ExtrudeGeometry(fixedUpperShape, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2 });
    fixedUpperGeo.translate(-2.1, 0.18, -0.04);
    d.push(fixedLowerGeo, fixedUpperGeo);

    const fixedJawGroup = new THREE.Group();
    fixedJawGroup.add(new THREE.Mesh(fixedLowerGeo, mats.polishedChrome), new THREE.Mesh(fixedUpperGeo, mats.polishedChrome));
    registerPart(fixedJawGroup, [-0.55, 0, 0]);
    group.add(fixedJawGroup);

    // Movable slider assembly
    const sliderGroup = new THREE.Group();
    const carriageGeo = new THREE.BoxGeometry(1.1, 0.5, 0.14);
    const carriage = new THREE.Mesh(carriageGeo, mats.satinSteel);
    carriage.position.set(-0.65, 0, 0);

    // Movable jaws (mirrored)
    const movLowerShape = new THREE.Shape();
    movLowerShape.moveTo(0, 0);
    movLowerShape.lineTo(-0.42, 0);
    movLowerShape.lineTo(-0.42, -0.82);
    movLowerShape.lineTo(-0.14, -1.18);
    movLowerShape.lineTo(0, -1.18);
    movLowerShape.closePath();
    const movLowerGeo = new THREE.ExtrudeGeometry(movLowerShape, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2 });
    movLowerGeo.translate(-0.78, -0.18, -0.04);

    const movUpperShape = new THREE.Shape();
    movUpperShape.moveTo(0, 0);
    movUpperShape.lineTo(-0.28, 0);
    movUpperShape.lineTo(-0.06, 0.55);
    movUpperShape.lineTo(0, 0.55);
    movUpperShape.closePath();
    const movUpperGeo = new THREE.ExtrudeGeometry(movUpperShape, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2 });
    movUpperGeo.translate(-0.78, 0.18, -0.04);

    const thumbRoller = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 24), mats.knurledChrome);
    thumbRoller.rotation.x = Math.PI / 2;
    thumbRoller.position.set(-0.32, -0.32, 0);

    const lockScrew = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.22, 20), mats.knurledChrome);
    lockScrew.position.set(-0.65, 0.34, 0);

    d.push(carriageGeo, movLowerGeo, movUpperGeo, thumbRoller.geometry, lockScrew.geometry);
    sliderGroup.add(
      carriage,
      new THREE.Mesh(movLowerGeo, mats.polishedChrome),
      new THREE.Mesh(movUpperGeo, mats.polishedChrome),
      thumbRoller,
      lockScrew
    );
    registerPart(sliderGroup, [0.4, 0, 0.35]);
    group.add(sliderGroup);

    // Depth Rod
    const depthRodGeo = new THREE.BoxGeometry(2.8, 0.06, 0.03);
    d.push(depthRodGeo);
    const depthRod = new THREE.Mesh(depthRodGeo, mats.polishedChrome);
    depthRod.position.set(1.15, 0, -0.055);
    registerPart(depthRod, [0.8, 0, -0.35]);
    group.add(depthRod);

    hotspots.push(
      { id: 'ext-jaws', label: 'External Measuring Jaws', detail: 'Precision ground faces for outer diameters & widths', position: new THREE.Vector3(-1.45, -0.85, 0.12) },
      { id: 'int-jaws', label: 'Internal Measuring Jaws', detail: 'Knife-edge nibs for bore & slot measurements', position: new THREE.Vector3(-1.45, 0.65, 0.12) },
      { id: 'beam', label: 'Graduated Stainless Beam', detail: 'Laser/etched millimeter main scale', position: new THREE.Vector3(0.65, 0.24, 0.1) },
      { id: 'depth', label: 'Depth Measuring Blade', detail: 'Integrated rod for blind holes and step depths', position: new THREE.Vector3(2.25, 0.05, -0.08) }
    );
  } else if (id === 'dial-indicator') {
    // Cylindrical case body
    const caseGeo = new THREE.CylinderGeometry(1.1, 1.1, 0.42, 48);
    const backLugGeo = new THREE.BoxGeometry(0.45, 0.55, 0.16);
    const stemGeo = new THREE.CylinderGeometry(0.14, 0.14, 1.05, 28);
    const plungerGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.75, 24);
    const contactTipGeo = new THREE.SphereGeometry(0.085, 24, 24);

    d.push(caseGeo, backLugGeo, stemGeo, plungerGeo, contactTipGeo);

    const caseMesh = new THREE.Mesh(caseGeo, mats.darkAnodized);
    caseMesh.rotation.x = Math.PI / 2;
    registerPart(caseMesh, [0, 0, -0.25]);
    group.add(caseMesh);

    const lugMesh = new THREE.Mesh(backLugGeo, mats.satinSteel);
    lugMesh.position.set(0, 1.25, -0.18);
    registerPart(lugMesh, [0, 0.45, -0.35]);
    group.add(lugMesh);

    // Dial Face
    const dialTex = createDialFaceTexture(mats.maxAnisotropy);
    const dialMat = new THREE.MeshStandardMaterial({ map: dialTex, roughness: 0.45, metalness: 0.05 });
    const dialGeo = new THREE.CircleGeometry(0.96, 48);
    d.push(dialTex, dialMat, dialGeo);
    const dialFace = new THREE.Mesh(dialGeo, dialMat);
    dialFace.position.set(0, 0, 0.22);
    registerPart(dialFace, [0, 0, 0.1]);
    group.add(dialFace);

    // Needle Assembly
    const needleGroup = new THREE.Group();
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 20), mats.brassMat);
    hub.rotation.x = Math.PI / 2;
    const pointer = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.85, 0.015), mats.darkAnodized);
    pointer.position.set(0, 0.32, 0.02);
    d.push(hub.geometry, pointer.geometry);
    needleGroup.add(hub, pointer);
    needleGroup.position.set(0, 0, 0.24);
    needleGroup.rotation.z = -0.45;
    registerPart(needleGroup, [0, 0, 0.35]);
    group.add(needleGroup);

    // Bezel Ring + Crystal
    const bezelGroup = new THREE.Group();
    const bezelGeo = new THREE.TorusGeometry(1.04, 0.09, 20, 48);
    const bezelMesh = new THREE.Mesh(bezelGeo, mats.knurledChrome);
    bezelMesh.position.set(0, 0, 0.24);

    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.28,
      roughness: 0.06,
      metalness: 0.05,
      clearcoat: 1.0,
      depthWrite: false,
    });
    const crystalGeo = new THREE.CircleGeometry(0.98, 48);
    const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
    crystalMesh.position.set(0, 0, 0.29);
    crystalMesh.renderOrder = 2;

    d.push(bezelGeo, crystalMat, crystalGeo);
    bezelGroup.add(bezelMesh, crystalMesh);
    registerPart(bezelGroup, [0, 0, 0.72]);
    group.add(bezelGroup);

    // Mounting Stem & Plunger
    const stemMesh = new THREE.Mesh(stemGeo, mats.polishedChrome);
    stemMesh.position.set(0, -1.42, 0);
    registerPart(stemMesh, [0, -0.35, 0]);
    group.add(stemMesh);

    const plungerGroup = new THREE.Group();
    const plungerMesh = new THREE.Mesh(plungerGeo, mats.polishedChrome);
    plungerMesh.position.set(0, -2.18, 0);
    const tipMesh = new THREE.Mesh(contactTipGeo, mats.carbideMat);
    tipMesh.position.set(0, -2.56, 0);
    plungerGroup.add(plungerMesh, tipMesh);
    registerPart(plungerGroup, [0, -0.75, 0]);
    group.add(plungerGroup);

    group.position.set(0, 0.55, 0);

    hotspots.push(
      { id: 'dial', label: '0–100 Graduated Dial', detail: 'High-contrast 0.01 mm resolution dial face', position: new THREE.Vector3(0.45, 0.9, 0.35) },
      { id: 'bezel', label: 'Knurled Zero-Set Bezel', detail: 'Rotating bezel clamp for zero alignment', position: new THREE.Vector3(-0.95, 0.75, 0.35) },
      { id: 'stem', label: 'Precision Mounting Stem', detail: '8 mm clamping stem for magnetic bases & comparator stands', position: new THREE.Vector3(0.2, -0.85, 0.1) },
      { id: 'tip', label: 'Hardened Contact Point', detail: 'Wear-resistant spherical plunger tip', position: new THREE.Vector3(0.15, -1.95, 0.1) }
    );
  } else if (id === 'end-mill') {
    // Solid Carbide End Mill (4-Flute Helical)
    const shankGeo = new THREE.CylinderGeometry(0.38, 0.38, 1.8, 36);
    const chamferGeo = new THREE.CylinderGeometry(0.38, 0.34, 0.16, 36);
    const neckGeo = new THREE.CylinderGeometry(0.32, 0.35, 0.3, 36);
    const coreGeo = new THREE.CylinderGeometry(0.23, 0.23, 2.0, 32);
    d.push(shankGeo, chamferGeo, neckGeo, coreGeo);

    const shankMesh = new THREE.Mesh(shankGeo, mats.carbideMat);
    shankMesh.position.set(0, 1.15, 0);
    registerPart(shankMesh, [0, 0.4, 0]);
    group.add(shankMesh);

    const collarRing = new THREE.Mesh(chamferGeo, mats.polishedChrome);
    collarRing.position.set(0, 0.22, 0);
    registerPart(collarRing, [0, 0.15, 0]);
    group.add(collarRing);

    const neckMesh = new THREE.Mesh(neckGeo, mats.tialnBronze);
    neckMesh.position.set(0, 0.02, 0);
    registerPart(neckMesh, [0, 0, 0]);
    group.add(neckMesh);

    const fluteCore = new THREE.Mesh(coreGeo, mats.tialnBronze);
    fluteCore.position.set(0, -1.1, 0);
    registerPart(fluteCore, [0, -0.25, 0]);
    group.add(fluteCore);

    // 4 Helical Flutes using TubeGeometry
    const fluteGroup = new THREE.Group();
    const turns = 1.15;
    const pointsPerFlute = 42;
    for (let f = 0; f < 4; f++) {
      const baseAngle = (f / 4) * Math.PI * 2;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= pointsPerFlute; i++) {
        const t = i / pointsPerFlute;
        const y = -0.12 - t * 1.98;
        const angle = baseAngle + t * Math.PI * 2 * turns;
        const r = 0.29;
        pts.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const fluteGeo = new THREE.TubeGeometry(curve, 44, 0.088, 12, false);
      d.push(fluteGeo);
      const fluteMesh = new THREE.Mesh(fluteGeo, mats.tialnBronze);
      fluteGroup.add(fluteMesh);
    }
    registerPart(fluteGroup, [0, -0.55, 0]);
    group.add(fluteGroup);

    // End cutting teeth cap
    const endCapGeo = new THREE.CylinderGeometry(0.35, 0.28, 0.1, 16);
    d.push(endCapGeo);
    const endCap = new THREE.Mesh(endCapGeo, mats.tialnBronze);
    endCap.position.set(0, -2.12, 0);
    registerPart(endCap, [0, -0.8, 0]);
    group.add(endCap);

    group.rotation.z = -0.35;
    group.position.set(0, 0.45, 0);

    hotspots.push(
      { id: 'shank', label: 'Precision Cylindrical Shank', detail: 'h6-tolerance ground shank for ER collets & hydraulic chucks', position: new THREE.Vector3(-0.35, 1.55, 0.2) },
      { id: 'coating', label: 'TiAlN Thermal Coating', detail: 'Heat-resistant coating for dry & high-speed CNC milling', position: new THREE.Vector3(0.25, 0.45, 0.25) },
      { id: 'flutes', label: '4 Helical Cutting Flutes', detail: 'Balanced chip evacuation for slotting and profiling', position: new THREE.Vector3(0.45, -0.65, 0.25) }
    );
  } else {
    // Go / No-Go Thread Plug Gauge
    // Hexagonal Anodized Handle
    const handleGeo = new THREE.CylinderGeometry(0.32, 0.32, 1.85, 6);
    const goBandGeo = new THREE.CylinderGeometry(0.33, 0.33, 0.14, 6);
    const nogoBandGeo = new THREE.CylinderGeometry(0.33, 0.33, 0.14, 6);
    d.push(handleGeo, goBandGeo, nogoBandGeo);

    const handleGroup = new THREE.Group();
    const handleMesh = new THREE.Mesh(handleGeo, mats.darkAnodized);
    handleMesh.rotation.z = Math.PI / 2;
    const goBand = new THREE.Mesh(goBandGeo, mats.greenAccent);
    goBand.rotation.z = Math.PI / 2;
    goBand.position.set(-0.78, 0, 0);
    const nogoBand = new THREE.Mesh(nogoBandGeo, mats.redAccent);
    nogoBand.rotation.z = Math.PI / 2;
    nogoBand.position.set(0.78, 0, 0);
    handleGroup.add(handleMesh, goBand, nogoBand);
    registerPart(handleGroup, [0, 0, 0]);
    group.add(handleGroup);

    // Go Side (Left, longer gauging thread)
    const goGroup = new THREE.Group();
    const goCollet = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.25, 24), mats.satinSteel);
    goCollet.rotation.z = Math.PI / 2;
    goCollet.position.set(-1.05, 0, 0);
    const goCore = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.95, 28), mats.polishedChrome);
    goCore.rotation.z = Math.PI / 2;
    goCore.position.set(-1.62, 0, 0);
    d.push(goCollet.geometry, goCore.geometry);
    goGroup.add(goCollet, goCore);

    // Helical Thread Ridges (Go)
    const goPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 160; i++) {
      const t = i / 160;
      const x = -1.18 - t * 0.88;
      const a = t * Math.PI * 2 * 10;
      goPts.push(new THREE.Vector3(x, Math.cos(a) * 0.235, Math.sin(a) * 0.235));
    }
    const goThreadGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(goPts), 160, 0.025, 6, false);
    d.push(goThreadGeo);
    goGroup.add(new THREE.Mesh(goThreadGeo, mats.polishedChrome));
    registerPart(goGroup, [-0.65, 0, 0]);
    group.add(goGroup);

    // No-Go Side (Right, shorter gauging thread)
    const nogoGroup = new THREE.Group();
    const nogoCollet = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.25, 24), mats.satinSteel);
    nogoCollet.rotation.z = Math.PI / 2;
    nogoCollet.position.set(1.05, 0, 0);
    const nogoCore = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.225, 0.56, 28), mats.polishedChrome);
    nogoCore.rotation.z = Math.PI / 2;
    nogoCore.position.set(1.42, 0, 0);
    d.push(nogoCollet.geometry, nogoCore.geometry);
    nogoGroup.add(nogoCollet, nogoCore);

    const nogoPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 100; i++) {
      const t = i / 100;
      const x = 1.18 + t * 0.5;
      const a = t * Math.PI * 2 * 6;
      nogoPts.push(new THREE.Vector3(x, Math.cos(a) * 0.24, Math.sin(a) * 0.24));
    }
    const nogoThreadGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(nogoPts), 100, 0.025, 6, false);
    d.push(nogoThreadGeo);
    nogoGroup.add(new THREE.Mesh(nogoThreadGeo, mats.polishedChrome));
    registerPart(nogoGroup, [0.65, 0, 0]);
    group.add(nogoGroup);

    hotspots.push(
      { id: 'go', label: 'GO Thread Member', detail: 'Verifies minimum pitch & major diameter across full thread length', position: new THREE.Vector3(-1.6, 0.35, 0.1) },
      { id: 'handle', label: 'Hexagonal Anodized Handle', detail: 'Anti-roll grip with color-coded Go / No-Go end bands', position: new THREE.Vector3(0, 0.42, 0.1) },
      { id: 'nogo', label: 'NO-GO Thread Member', detail: 'Shorter profile checking maximum pitch diameter tolerance limit', position: new THREE.Vector3(1.45, 0.35, 0.1) }
    );
  }

  return { group, hotspots, disposables: d };
}
