import * as THREE from "three";
import { merge } from "@/components/kit/codeModel";

const CORE_R = 0.964;
const SEAM_R = 0.972;
const WALL_R = 0.992;
const CREST_R = 1.01;
const DOME_R = 1.021;
const APEX_R = 1.028;
const EDGE_SUB = 6;

const GAP_OUTER = 0.017;
const GAP_INNER = 0.044;

const basisFor = (normal: THREE.Vector3) => {
  const ref = Math.abs(normal.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
  const t1 = new THREE.Vector3().crossVectors(ref, normal).normalize();
  const t2 = new THREE.Vector3().crossVectors(normal, t1).normalize();
  return { t1, t2 };
};

const sortCCW = (points: THREE.Vector3[], normal: THREE.Vector3) => {
  const { t1, t2 } = basisFor(normal);
  return [...points].sort((a, b) => Math.atan2(a.dot(t2), a.dot(t1)) - Math.atan2(b.dot(t2), b.dot(t1)));
};

const buildMicroBumpTexture = () => {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, size, size);
    const step = 16;
    for (let row = -1; row <= size / step + 1; row += 1) {
      for (let col = -1; col <= size / step + 1; col += 1) {
        const cx = col * step + (row % 2 === 0 ? 0 : step / 2);
        const cy = row * step * 0.866;
        const grad = ctx.createRadialGradient(cx - 1.5, cy - 1.5, 0.5, cx, cy, step * 0.46);
        grad.addColorStop(0, "#d8d8d8");
        grad.addColorStop(0.7, "#8a8a8a");
        grad.addColorStop(1, "#383838");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, step * 0.46, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3.2, 3.2);
  tex.needsUpdate = true;
  return tex;
};

const buildPanelGeometry = (rawPoly: THREE.Vector3[]) => {
  const center = rawPoly.reduce((acc, p) => acc.add(p), new THREE.Vector3()).normalize();
  const poly = sortCCW(rawPoly, center);
  const { t1, t2 } = basisFor(center);

  const avgDist = poly.reduce((sum, p) => sum + p.distanceTo(center), 0) / poly.length;
  const outerScale = Math.max(0.25, 1 - GAP_OUTER / avgDist);
  const innerScale = Math.max(0.2, 1 - GAP_INNER / avgDist);
  const domeScale = 0.52;

  const sampleRing = (scale: number, radius: number) => {
    const ring: THREE.Vector3[] = [];
    for (let i = 0; i < poly.length; i += 1) {
      const a = poly[i];
      const b = poly[(i + 1) % poly.length];
      for (let s = 0; s < EDGE_SUB; s += 1) {
        const edgePt = new THREE.Vector3().lerpVectors(a, b, s / EDGE_SUB).normalize();
        const pulled = new THREE.Vector3().lerpVectors(center, edgePt, scale).normalize();
        ring.push(pulled.multiplyScalar(radius));
      }
    }
    return ring;
  };

  const rBase = sampleRing(outerScale, CORE_R);
  const rWall = sampleRing(outerScale, WALL_R);
  const rCrest = sampleRing(innerScale, CREST_R);
  const rDome = sampleRing(domeScale, DOME_R);
  const apex = center.clone().multiplyScalar(APEX_R);
  const n = rBase.length;

  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];

  const uvOf = (p: THREE.Vector3): [number, number] => [p.dot(t1) * 1.4 + 0.5, p.dot(t2) * 1.4 + 0.5];

  const pushTri = (
    a: THREE.Vector3,
    b: THREE.Vector3,
    c: THREE.Vector3,
    na: THREE.Vector3,
    nb: THREE.Vector3,
    nc: THREE.Vector3,
    refNormal: THREE.Vector3,
  ) => {
    const ab = new THREE.Vector3().subVectors(b, a);
    const ac = new THREE.Vector3().subVectors(c, a);
    const triN = new THREE.Vector3().crossVectors(ab, ac);
    const flip = triN.dot(refNormal) < 0;
    const pts = flip ? [a, c, b] : [a, b, c];
    const nms = flip ? [na, nc, nb] : [na, nb, nc];
    for (let k = 0; k < 3; k += 1) {
      positions.push(pts[k].x, pts[k].y, pts[k].z);
      normals.push(nms[k].x, nms[k].y, nms[k].z);
      const uv = uvOf(pts[k]);
      uvs.push(uv[0], uv[1]);
    }
  };

  const pushQuad = (
    a: THREE.Vector3,
    b: THREE.Vector3,
    c: THREE.Vector3,
    d: THREE.Vector3,
    na: THREE.Vector3,
    nb: THREE.Vector3,
    nc: THREE.Vector3,
    nd: THREE.Vector3,
    refNormal: THREE.Vector3,
  ) => {
    pushTri(a, b, c, na, nb, nc, refNormal);
    pushTri(a, c, d, na, nc, nd, refNormal);
  };

  const sidePositions: number[] = [];
  const sideNormals: number[] = [];
  const sideUvs: number[] = [];
  const pushSideTri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, faceN: THREE.Vector3) => {
    const ab = new THREE.Vector3().subVectors(b, a);
    const ac = new THREE.Vector3().subVectors(c, a);
    const triN = new THREE.Vector3().crossVectors(ab, ac);
    const pts = triN.dot(faceN) >= 0 ? [a, b, c] : [a, c, b];
    for (let k = 0; k < 3; k += 1) {
      sidePositions.push(pts[k].x, pts[k].y, pts[k].z);
      sideNormals.push(faceN.x, faceN.y, faceN.z);
      const uv = uvOf(pts[k]);
      sideUvs.push(uv[0], uv[1]);
    }
  };

  const smoothDomeNormal = (pt: THREE.Vector3, radialMix: number) =>
    new THREE.Vector3().copy(pt).normalize().lerp(center, radialMix).normalize();

  for (let i = 0; i < n; i += 1) {
    const next = (i + 1) % n;

    const wallMid = new THREE.Vector3().add(rBase[i]).add(rBase[next]).add(rWall[i]).add(rWall[next]).multiplyScalar(0.25);
    const outFromCenter = wallMid.clone().sub(center.clone().multiplyScalar(wallMid.dot(center))).normalize();
    pushSideTri(rBase[i], rBase[next], rWall[next], outFromCenter);
    pushSideTri(rBase[i], rWall[next], rWall[i], outFromCenter);

    const outI = rWall[i].clone().sub(center.clone().multiplyScalar(rWall[i].dot(center))).normalize();
    const outN = rWall[next].clone().sub(center.clone().multiplyScalar(rWall[next].dot(center))).normalize();
    const wallNI = new THREE.Vector3().copy(outI).multiplyScalar(0.68).addScaledVector(center, 0.72).normalize();
    const wallNN = new THREE.Vector3().copy(outN).multiplyScalar(0.68).addScaledVector(center, 0.72).normalize();
    const crestNI = smoothDomeNormal(rCrest[i], 0.22);
    const crestNN = smoothDomeNormal(rCrest[next], 0.22);
    const domeNI = smoothDomeNormal(rDome[i], 0.55);
    const domeNN = smoothDomeNormal(rDome[next], 0.55);

    const bevelRef = new THREE.Vector3().add(outFromCenter).add(center).normalize();
    pushQuad(rWall[i], rWall[next], rCrest[next], rCrest[i], wallNI, wallNN, crestNN, crestNI, bevelRef);

    const domeRef = new THREE.Vector3().add(rCrest[i]).add(rDome[next]).normalize();
    pushQuad(rCrest[i], rCrest[next], rDome[next], rDome[i], crestNI, crestNN, domeNN, domeNI, domeRef);

    pushTri(rDome[i], rDome[next], apex, domeNI, domeNN, center, center);
  }

  const topGeo = new THREE.BufferGeometry();
  topGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  topGeo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  topGeo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));

  const sideGeo = new THREE.BufferGeometry();
  sideGeo.setAttribute("position", new THREE.Float32BufferAttribute(sidePositions, 3));
  sideGeo.setAttribute("normal", new THREE.Float32BufferAttribute(sideNormals, 3));
  sideGeo.setAttribute("uv", new THREE.Float32BufferAttribute(sideUvs, 2));

  return merge([topGeo, sideGeo]);
};

export const buildGoalkeeperBall = (): THREE.Object3D => {
  const root = new THREE.Group();
  root.name = "goalkeeper-ball";

  const phi = (1 + Math.sqrt(5)) / 2;
  const rawVerts: [number, number, number][] = [
    [-1, phi, 0],
    [1, phi, 0],
    [-1, -phi, 0],
    [1, -phi, 0],
    [0, -1, phi],
    [0, 1, phi],
    [0, -1, -phi],
    [0, 1, -phi],
    [phi, 0, -1],
    [phi, 0, 1],
    [-phi, 0, -1],
    [-phi, 0, 1],
  ];
  const verts = rawVerts.map(([x, y, z]) => new THREE.Vector3(x, y, z).normalize());

  const rawFaces: [number, number, number][] = [
    [0, 11, 5],
    [0, 5, 1],
    [0, 1, 7],
    [0, 7, 10],
    [0, 10, 11],
    [1, 5, 9],
    [5, 11, 4],
    [11, 10, 2],
    [10, 7, 6],
    [7, 1, 8],
    [3, 9, 4],
    [3, 4, 2],
    [3, 2, 6],
    [3, 6, 8],
    [3, 8, 9],
    [4, 9, 5],
    [2, 4, 11],
    [6, 2, 10],
    [8, 6, 7],
    [9, 8, 1],
  ];

  const trunc = (u: number, v: number) =>
    new THREE.Vector3().addScaledVector(verts[u], 2).add(verts[v]).divideScalar(3).normalize();

  const hexPolys: THREE.Vector3[][] = rawFaces.map(([a, b, c]) => [
    trunc(a, b),
    trunc(b, a),
    trunc(b, c),
    trunc(c, b),
    trunc(c, a),
    trunc(a, c),
  ]);

  const pentPolys: THREE.Vector3[][] = verts.map((_, v) => {
    const neighbors = new Set<number>();
    rawFaces.forEach((face) => {
      if (face.includes(v)) {
        face.forEach((idx) => {
          if (idx !== v) neighbors.add(idx);
        });
      }
    });
    return Array.from(neighbors).map((n) => trunc(v, n));
  });

  const bumpMap = buildMicroBumpTexture();

  const hexMaterial = new THREE.MeshPhysicalMaterial({
    name: "ball-hex-crystal",
    color: "#e8f2ea",
    metalness: 0.14,
    roughness: 0.24,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    sheen: 0.35,
    sheenColor: "#39ff14",
    sheenRoughness: 0.45,
    bumpMap,
    bumpScale: 0.008,
  });

  const pentMaterial = new THREE.MeshPhysicalMaterial({
    name: "ball-pent-obsidian",
    color: "#142116",
    metalness: 0.62,
    roughness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    sheen: 0.45,
    sheenColor: "#39ff14",
    sheenRoughness: 0.32,
    bumpMap,
    bumpScale: 0.006,
  });

  const seamMaterial = new THREE.MeshStandardMaterial({
    name: "ball-neon-seams",
    color: "#108f06",
    emissive: "#39ff14",
    emissiveIntensity: 1.08,
    roughness: 0.25,
    metalness: 0.1,
  });

  const hexGeo = merge(hexPolys.map(buildPanelGeometry));
  const pentGeo = merge(pentPolys.map(buildPanelGeometry));
  const seamGeo = new THREE.SphereGeometry(SEAM_R, 64, 48);

  const seamMesh = new THREE.Mesh(seamGeo, seamMaterial);
  seamMesh.name = "seam-core";
  const hexMesh = new THREE.Mesh(hexGeo, hexMaterial);
  hexMesh.name = "hex-panels";
  const pentMesh = new THREE.Mesh(pentGeo, pentMaterial);
  pentMesh.name = "pent-panels";

  root.add(seamMesh, hexMesh, pentMesh);
  root.rotation.set(0.24, 0.35, -0.18);

  return root;
};
