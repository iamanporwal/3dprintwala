import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { D2CModelShape } from '../data/catalog';

interface D2CProduct3DPreviewProps {
  shape: D2CModelShape;
  colorHex: string;
  heightClass?: string;
}

function buildConsumerGeometry(shape: D2CModelShape): THREE.BufferGeometry {
  switch (shape) {
    case 'spiral-lamp':
      return new THREE.TorusKnotGeometry(0.92, 0.3, 160, 28, 2, 3);
    case 'moon-lamp':
      return new THREE.IcosahedronGeometry(1.12, 4);
    case 'name-sign':
      return new THREE.ExtrudeGeometry(
        new THREE.Shape([
          new THREE.Vector2(-1.35, -0.42),
          new THREE.Vector2(1.35, -0.42),
          new THREE.Vector2(1.22, 0.42),
          new THREE.Vector2(-1.22, 0.42),
        ]),
        { depth: 0.42, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 3 }
      );
    case 'wave-vase': {
      const pts: THREE.Vector2[] = [];
      for (let i = 0; i <= 24; i++) {
        const t = i / 24;
        const r = 0.6 + Math.sin(t * Math.PI * 2.2) * 0.22 + (1 - t) * 0.14;
        pts.push(new THREE.Vector2(r, t * 2.2 - 1.1));
      }
      return new THREE.LatheGeometry(pts, 48);
    }
    case 'ribbed-planter':
      return new THREE.CylinderGeometry(1.05, 0.78, 1.35, 10, 1);
    case 'headphone-stand':
      return new THREE.TorusGeometry(0.92, 0.22, 24, 48, Math.PI * 1.4);
    case 'crystal-dragon':
      return new THREE.TorusKnotGeometry(0.86, 0.24, 140, 18, 3, 4);
    case 'desk-caddy':
    default:
      return new THREE.BoxGeometry(1.85, 0.78, 1.15, 4, 2, 4);
  }
}

/**
 * Soft-lit consumer 3D product studio pedestal.
 * Lets D2C shoppers spin the product and preview colors in real time.
 */
export function D2CProduct3DPreview({
  shape,
  colorHex,
  heightClass = 'h-[320px] sm:h-[390px]',
}: D2CProduct3DPreviewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const meshRef = useRef<THREE.Mesh | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const w = container.clientWidth || 400;
    const h = container.clientHeight || 360;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 100);
    camera.position.set(0, 1.75, 5.9);
    camera.lookAt(0, 0.05, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Warm consumer studio lighting
    scene.add(new THREE.AmbientLight(0xffffff, 1.1));

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.8);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe0e7ff, 0.9);
    fillLight.position.set(-4, 3, 2);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xff8a4c, 2.5, 12);
    rimLight.position.set(0, 2.5, -3.5);
    scene.add(rimLight);

    const stage = new THREE.Group();
    scene.add(stage);

    // Minimalist round studio pedestal
    const pedestalGeo = new THREE.CylinderGeometry(1.75, 1.85, 0.14, 64);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.45,
      metalness: 0.05,
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.y = -1.15;
    stage.add(pedestal);

    const mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(colorHex),
      roughness: 0.36,
      metalness: 0.08,
    });
    materialRef.current = mat;

    const geo = buildConsumerGeometry(shape);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = 0.2;
    meshRef.current = mesh;
    stage.add(mesh);

    let dragging = false;
    let prevX = 0;
    let rotY = 0.4;
    let rotX = 0.08;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      prevX = e.clientX;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      rotY += (e.clientX - prevX) * 0.012;
      prevX = e.clientX;
    };
    const onUp = () => {
      dragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      if (!container) return;
      const cw = container.clientWidth;
      const ch = container.clientHeight;
      if (!cw || !ch) return;
      camera.aspect = cw / ch;
      camera.updateProjectionMatrix();
      renderer.setSize(cw, ch);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();
      if (!dragging) rotY += 0.006;
      stage.rotation.y += (rotY - stage.rotation.y) * 0.09;
      stage.rotation.x += (rotX - stage.rotation.x) * 0.09;
      if (meshRef.current) {
        meshRef.current.position.y = 0.18 + Math.sin(t * 1.8) * 0.06;
      }
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      pedestalGeo.dispose();
      pedestalMat.dispose();
      meshRef.current?.geometry.dispose();
      mat.dispose();
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, []);

  useEffect(() => {
    if (!meshRef.current) return;
    meshRef.current.geometry.dispose();
    meshRef.current.geometry = buildConsumerGeometry(shape);
  }, [shape]);

  useEffect(() => {
    if (!materialRef.current) return;
    materialRef.current.color.set(colorHex);
    materialRef.current.needsUpdate = true;
  }, [colorHex]);

  return (
    <div
      ref={containerRef}
      className={`${heightClass} w-full cursor-grab active:cursor-grabbing`}
      title="Drag to spin 360°"
    />
  );
}
