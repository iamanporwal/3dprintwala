import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface STLViewerCanvasProps {
  geometry: THREE.BufferGeometry | null;
  colorHex: string;
  wireframe: boolean;
  scaleFactor: number;
}

/**
 * Renders any parsed STL or preset BufferGeometry inside a centered,
 * auto-framed Three.js studio viewport with pointer drag & zoom.
 */
export function STLViewerCanvas({
  geometry,
  colorHex,
  wireframe,
  scaleFactor,
}: STLViewerCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const meshRef = useRef<THREE.Mesh | null>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 2000);
    camera.position.set(120, 95, 145);
    camera.lookAt(0, 20, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Studio three-point lighting
    scene.add(new THREE.AmbientLight(0xe2e8f0, 0.9));

    const key = new THREE.DirectionalLight(0xffffff, 1.9);
    key.position.set(120, 180, 140);
    scene.add(key);

    const fill = new THREE.DirectionalLight(0x00e5ff, 0.7);
    fill.position.set(-140, 80, -100);
    scene.add(fill);

    const back = new THREE.DirectionalLight(0xff5a1f, 0.8);
    back.position.set(0, 60, -160);
    scene.add(back);

    const pivot = new THREE.Group();
    scene.add(pivot);

    // Build plate grid (200mm x 200mm)
    const grid = new THREE.GridHelper(180, 18, 0xff5a1f, 0x1e293b);
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.5;
    pivot.add(grid);

    const mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(colorHex),
      metalness: 0.25,
      roughness: 0.35,
      wireframe,
    });
    materialRef.current = mat;

    const mesh = new THREE.Mesh(new THREE.BufferGeometry(), mat);
    meshRef.current = mesh;
    pivot.add(mesh);

    let dragging = false;
    let prevX = 0;
    let prevY = 0;
    let rotY = 0.5;
    let rotX = 0.12;
    let zoomDist = 190;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      rotY += (e.clientX - prevX) * 0.01;
      rotX = THREE.MathUtils.clamp(rotX + (e.clientY - prevY) * 0.008, -0.6, 0.9);
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onUp = () => {
      dragging = false;
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      zoomDist = THREE.MathUtils.clamp(zoomDist + e.deltaY * 0.15, 65, 380);
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    dom.addEventListener('wheel', onWheel, { passive: false });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let raf = 0;
    const renderLoop = () => {
      raf = requestAnimationFrame(renderLoop);
      if (!dragging) rotY += 0.004;
      pivot.rotation.y += (rotY - pivot.rotation.y) * 0.1;
      pivot.rotation.x += (rotX - pivot.rotation.x) * 0.1;

      const camVec = new THREE.Vector3(0.55, 0.42, 0.72).normalize().multiplyScalar(zoomDist);
      camera.position.lerp(camVec, 0.1);
      camera.lookAt(0, 22, 0);

      renderer.render(scene, camera);
    };
    renderLoop();

    return () => {
      cancelAnimationFrame(raf);
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      dom.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
      mat.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  // Update geometry and auto-scale to fit the 180mm virtual build plate cleanly
  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh || !geometry) return;

    geometry.computeBoundingBox();
    const box = geometry.boundingBox!;
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z, 1);

    // Normalize display size nicely onto the build plate while reflecting user scale slider
    const baseFit = 82 / maxDim;
    mesh.geometry = geometry;
    mesh.scale.setScalar(baseFit * scaleFactor);
  }, [geometry, scaleFactor]);

  // Update live material color & wireframe
  useEffect(() => {
    if (!materialRef.current) return;
    materialRef.current.color.set(colorHex);
    materialRef.current.wireframe = wireframe;
    materialRef.current.needsUpdate = true;
  }, [colorHex, wireframe]);

  return (
    <div
      ref={mountRef}
      className="h-[310px] w-full cursor-grab active:cursor-grabbing sm:h-[370px]"
      title="Drag to rotate · Scroll to zoom"
    />
  );
}
