import * as THREE from 'three';

export interface ParsedMeshStats {
  geometry: THREE.BufferGeometry;
  triangleCount: number;
  dimensionsMm: { x: number; y: number; z: number };
  volumeCm3: number;
  fileName: string;
}

/**
 * Parses binary or ASCII STL ArrayBuffer into a centered, normalized Three.js BufferGeometry
 * and computes exact bounding dimensions (mm) and mesh volume (cm^3).
 */
export function parseSTLBuffer(buffer: ArrayBuffer, fileName: string): ParsedMeshStats {
  const isBinary = checkIsBinarySTL(buffer);
  const geometry = isBinary ? parseBinarySTL(buffer) : parseASCIISTL(buffer);

  geometry.computeVertexNormals();
  geometry.computeBoundingBox();

  const box = geometry.boundingBox!;
  const size = new THREE.Vector3();
  box.getSize(size);

  const center = new THREE.Vector3();
  box.getCenter(center);

  // Center X/Z and place bottom face on Y=0 build plate
  geometry.translate(-center.x, -box.min.y, -center.z);

  const pos = geometry.getAttribute('position');
  const triangleCount = pos.count / 3;
  const volumeMm3 = computeSignedMeshVolume(pos);
  const volumeCm3 = Math.max(0.5, Number((volumeMm3 / 1000).toFixed(2)));

  return {
    geometry,
    triangleCount,
    dimensionsMm: {
      x: Number(size.x.toFixed(1)),
      y: Number(size.y.toFixed(1)),
      z: Number(size.z.toFixed(1)),
    },
    volumeCm3,
    fileName,
  };
}

function checkIsBinarySTL(buffer: ArrayBuffer): boolean {
  if (buffer.byteLength < 84) return false;
  const view = new DataView(buffer);
  const faceCount = view.getUint32(80, true);
  const expectedSize = 84 + faceCount * 50;
  if (expectedSize === buffer.byteLength) return true;

  // Fallback header check
  const decoder = new TextDecoder('utf-8');
  const headerText = decoder.decode(buffer.slice(0, 80)).trim().toLowerCase();
  return !headerText.startsWith('solid');
}

function parseBinarySTL(buffer: ArrayBuffer): THREE.BufferGeometry {
  const view = new DataView(buffer);
  const faces = view.getUint32(80, true);
  const vertices = new Float32Array(faces * 9);

  for (let i = 0; i < faces; i++) {
    const offset = 84 + i * 50;
    for (let v = 0; v < 3; v++) {
      const vOffset = offset + 12 + v * 12;
      const outIdx = i * 9 + v * 3;
      vertices[outIdx] = view.getFloat32(vOffset, true);
      vertices[outIdx + 1] = view.getFloat32(vOffset + 4, true);
      vertices[outIdx + 2] = view.getFloat32(vOffset + 8, true);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
  // STL files commonly use Z-up; rotate -90 deg around X so Z-up maps to Three.js Y-up
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}

function parseASCIISTL(buffer: ArrayBuffer): THREE.BufferGeometry {
  const text = new TextDecoder('utf-8').decode(buffer);
  const vertexRegex = /vertex\s+([-+]?[0-9]*\.?[0-9]+(?:[eE][-+]?[0-9]+)?)\s+([-+]?[0-9]*\.?[0-9]+(?:[eE][-+]?[0-9]+)?)\s+([-+]?[0-9]*\.?[0-9]+(?:[eE][-+]?[0-9]+)?)/g;
  const coords: number[] = [];
  let match: RegExpExecArray | null;

  while ((match = vertexRegex.exec(text)) !== null) {
    coords.push(parseFloat(match[1]), parseFloat(match[2]), parseFloat(match[3]));
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(coords), 3));
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}

function computeSignedMeshVolume(posAttr: THREE.BufferAttribute | THREE.InterleavedBufferAttribute): number {
  let volume = 0;
  const p1 = new THREE.Vector3();
  const p2 = new THREE.Vector3();
  const p3 = new THREE.Vector3();
  const cross = new THREE.Vector3();

  for (let i = 0; i < posAttr.count; i += 3) {
    p1.fromBufferAttribute(posAttr, i);
    p2.fromBufferAttribute(posAttr, i + 1);
    p3.fromBufferAttribute(posAttr, i + 2);
    cross.crossVectors(p2, p3);
    volume += p1.dot(cross) / 6.0;
  }

  return Math.abs(volume);
}

/**
 * Generates high-detail procedural showcase geometries when testing the Instant Quote 3D Viewer
 * without needing to upload a file first.
 */
export function createShowcaseGeometry(presetId: string): ParsedMeshStats {
  let geometry: THREE.BufferGeometry;
  let volumeCm3 = 34.5;
  let dimensionsMm = { x: 84.0, y: 42.0, z: 84.0 };
  let fileName = 'helical_gear_v4.stl';

  switch (presetId) {
    case 'voronoi-lamp': {
      geometry = new THREE.TorusKnotGeometry(28, 8.5, 160, 28, 3, 5);
      volumeCm3 = 68.4;
      dimensionsMm = { x: 88.2, y: 88.2, z: 48.0 };
      fileName = 'sculpture_knot_shade.stl';
      break;
    }
    case 'drone-bracket': {
      geometry = new THREE.CylinderGeometry(32, 36, 26, 8, 2);
      volumeCm3 = 24.8;
      dimensionsMm = { x: 72.0, y: 26.0, z: 72.0 };
      fileName = 'carbon_gimbal_mount.stl';
      break;
    }
    case 'enclosure': {
      geometry = new THREE.BoxGeometry(86, 34, 58, 4, 2, 4);
      volumeCm3 = 46.2;
      dimensionsMm = { x: 86.0, y: 34.0, z: 58.0 };
      fileName = 'iot_sensor_enclosure_r2.stl';
      break;
    }
    case 'helical-gear':
    default: {
      geometry = new THREE.TorusKnotGeometry(26, 9, 128, 20, 2, 3);
      volumeCm3 = 38.6;
      dimensionsMm = { x: 82.4, y: 82.4, z: 36.5 };
      fileName = 'planetary_actuator_core.stl';
      break;
    }
  }

  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  const box = geometry.boundingBox!;
  const center = new THREE.Vector3();
  box.getCenter(center);
  geometry.translate(-center.x, -box.min.y, -center.z);

  const pos = geometry.getAttribute('position');
  const index = geometry.getIndex();
  const triangleCount = index ? index.count / 3 : pos.count / 3;

  return {
    geometry,
    triangleCount,
    dimensionsMm,
    volumeCm3,
    fileName,
  };
}
