import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive Three.js hero simulation:
 * Shows a precision 3D geometric part being printed layer-by-layer
 * with a live slicing plane, glowing laser/nozzle beam, and mouse-drag orbit.
 */
export function HeroThreeCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 2.2, 6.2);
    camera.lookAt(0, 0.35, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.localClippingEnabled = true;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xdbeafe, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimOrange = new THREE.PointLight(0xff5a1f, 6.5, 16);
    rimOrange.position.set(-3, 2.5, 2.5);
    scene.add(rimOrange);

    const rimCyan = new THREE.PointLight(0x00e5ff, 5.5, 16);
    rimCyan.position.set(3.2, 1.5, -2.5);
    scene.add(rimCyan);

    // Root assembly
    const assembly = new THREE.Group();
    scene.add(assembly);

    // Precision Build Plate Grid
    const gridHelper = new THREE.GridHelper(5.2, 16, 0x00e5ff, 0x1e293b);
    gridHelper.position.y = -1.25;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.45;
    assembly.add(gridHelper);

    const plateRingGeo = new THREE.RingGeometry(1.9, 1.94, 64);
    plateRingGeo.rotateX(-Math.PI / 2);
    const plateRingMat = new THREE.MeshBasicMaterial({
      color: 0xff5a1f,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
    });
    const plateRing = new THREE.Mesh(plateRingGeo, plateRingMat);
    plateRing.position.y = -1.24;
    assembly.add(plateRing);

    // Animated Layer-by-Layer Clipping Plane
    const clipPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0.2);

    // Main Printed Sculpture (Solid below clip plane)
    const partGeo = new THREE.TorusKnotGeometry(1.15, 0.36, 180, 32, 2, 3);
    const solidMat = new THREE.MeshStandardMaterial({
      color: 0x1e2636,
      metalness: 0.55,
      roughness: 0.28,
      clippingPlanes: [clipPlane],
      clipShadows: true,
    });
    const solidMesh = new THREE.Mesh(partGeo, solidMat);
    solidMesh.position.y = 0.35;
    assembly.add(solidMesh);

    // Glowing Blueprint Wireframe Shell (always visible above/around)
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const wireMesh = new THREE.Mesh(partGeo, wireMat);
    wireMesh.position.y = 0.35;
    assembly.add(wireMesh);

    // Active Laser Print Ring at the Clip Height
    const laserRingGeo = new THREE.RingGeometry(1.42, 1.5, 64);
    laserRingGeo.rotateX(-Math.PI / 2);
    const laserRingMat = new THREE.MeshBasicMaterial({
      color: 0xff5a1f,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
    });
    const laserRing = new THREE.Mesh(laserRingGeo, laserRingMat);
    assembly.add(laserRing);

    // Extruder Nozzle Assembly orbiting the active slice
    const nozzleGroup = new THREE.Group();
    const nozzleBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.025, 0.32, 16),
      new THREE.MeshStandardMaterial({
        color: 0xff5a1f,
        emissive: 0xff3d00,
        emissiveIntensity: 0.9,
        metalness: 0.8,
        roughness: 0.2,
      })
    );
    nozzleBody.position.y = 0.16;
    nozzleGroup.add(nozzleBody);

    const spark = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0x00e5ff })
    );
    nozzleGroup.add(spark);
    assembly.add(nozzleGroup);

    // Interactive Pointer Drag + Hover Tilt
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = 0.4;
    let targetRotX = 0.12;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        targetRotY += dx * 0.008;
        targetRotX = THREE.MathUtils.clamp(targetRotX + dy * 0.005, -0.45, 0.55);
        prevX = e.clientX;
        prevY = e.clientY;
      } else {
        const rect = container.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetRotX = 0.12 + ny * 0.22;
        if (!isDragging) {
          targetRotY += nx * 0.004;
        }
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!isDragging) {
        targetRotY += 0.0045;
      }

      assembly.rotation.y += (targetRotY - assembly.rotation.y) * 0.07;
      assembly.rotation.x += (targetRotX - assembly.rotation.x) * 0.07;

      // Oscillate printing layer height smoothly from -1.05 to +1.85
      const cycle = (Math.sin(t * 0.65) + 1) / 2; // 0..1
      const currentY = -1.05 + cycle * 2.85;
      clipPlane.constant = currentY;

      laserRing.position.y = currentY;
      laserRing.scale.setScalar(0.85 + Math.sin(t * 3) * 0.04);

      const orbitRadius = 1.15 * (0.65 + 0.35 * Math.sin(t * 1.4));
      nozzleGroup.position.set(
        Math.cos(t * 3.8) * orbitRadius,
        currentY,
        Math.sin(t * 3.8) * orbitRadius
      );

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', handleResize);
      partGeo.dispose();
      solidMat.dispose();
      wireMat.dispose();
      plateRingGeo.dispose();
      plateRingMat.dispose();
      laserRingGeo.dispose();
      laserRingMat.dispose();
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-[360px] w-full cursor-grab active:cursor-grabbing sm:h-[440px] lg:h-[500px]"
      title="Drag to inspect 3D print simulation"
    />
  );
}
