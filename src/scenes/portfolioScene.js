import * as THREE from "https://unpkg.com/three@0.164.1/build/three.module.js";

export function createPortfolioScene(mount) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  const pointer = new THREE.Vector2();
  const clock = new THREE.Clock();
  let frameId = 0;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.55;
  mount.appendChild(renderer.domElement);
  camera.position.set(0, 0, 9);

  const group = new THREE.Group();
  scene.add(group);

  const particleGroup = new THREE.Group();
  const networkPoints = [];
  const pointPositions = [];
  const linePositions = [];
  const linePairs = [];

  for (let i = 0; i < 84; i += 1) {
    const point = {
      baseX: (Math.random() - 0.5) * 10.5,
      baseY: (Math.random() - 0.5) * 5.7,
      baseZ: (Math.random() - 0.5) * 4.8 - 2.1,
      speed: 0.45 + Math.random() * 0.75,
      phase: Math.random() * Math.PI * 2,
    };
    networkPoints.push(point);
    pointPositions.push(point.baseX, point.baseY, point.baseZ);
  }

  for (let i = 0; i < networkPoints.length - 1; i += 2) {
    linePairs.push([i, i + 1]);
    linePositions.push(0, 0, 0, 0, 0, 0);
  }

  for (let i = 0; i < networkPoints.length - 6; i += 7) {
    linePairs.push([i, i + 6]);
    linePositions.push(0, 0, 0, 0, 0, 0);
  }

  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute("position", new THREE.Float32BufferAttribute(pointPositions, 3));
  const particleField = new THREE.Points(
    particleGeometry,
    new THREE.PointsMaterial({
      color: 0x67e8f9,
      size: 0.082,
      transparent: true,
      opacity: 0.86,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  particleGroup.add(particleField);

  const networkGeometry = new THREE.BufferGeometry();
  networkGeometry.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
  const networkLines = new THREE.LineSegments(
    networkGeometry,
    new THREE.LineBasicMaterial({
      color: 0x67e8f9,
      transparent: true,
      opacity: 0.26,
      blending: THREE.AdditiveBlending,
    })
  );
  particleGroup.add(networkLines);

  const pulseGeometry = new THREE.RingGeometry(0.16, 0.18, 48);
  const pulseMaterial = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.22,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
  const pulseRings = [];
  for (let i = 0; i < 5; i += 1) {
    const ring = new THREE.Mesh(pulseGeometry, pulseMaterial.clone());
    ring.position.set(-3.6 + i * 1.7, 1.8 - (i % 2) * 1.25, -2.6 + i * 0.2);
    ring.rotation.x = Math.PI / 2;
    ring.scale.setScalar(0.8 + i * 0.12);
    pulseRings.push(ring);
    particleGroup.add(ring);
  }

  scene.add(particleGroup);

  const heroCoreGeometry = new THREE.TorusKnotGeometry(1.15, 0.28, 150, 20);
  const heroCore = new THREE.Mesh(
    heroCoreGeometry,
    new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.55,
      roughness: 0.18,
      metalness: 0.38,
    })
  );
  heroCore.position.set(2.85, 0.75, -0.3);
  heroCore.scale.setScalar(0.78);
  group.add(heroCore);

  const desk = new THREE.Group();
  desk.position.set(2.8, -1.25, 0.25);
  desk.rotation.y = -0.28;

  const deskTop = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 0.16, 1.28),
    new THREE.MeshStandardMaterial({ color: 0x243149, roughness: 0.36, metalness: 0.16 })
  );
  deskTop.position.y = -0.42;
  desk.add(deskTop);

  const deskLegMaterial = new THREE.MeshStandardMaterial({ color: 0x0b1220, roughness: 0.45, metalness: 0.22 });
  [
    [-1.35, -0.98, -0.42],
    [1.35, -0.98, -0.42],
    [-1.35, -0.98, 0.48],
    [1.35, -0.98, 0.48],
  ].forEach(([x, y, z]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.08, 0.08), deskLegMaterial);
    leg.position.set(x, y, z);
    desk.add(leg);
  });

  const screen = new THREE.Mesh(
    new THREE.BoxGeometry(1.72, 1.08, 0.08),
    new THREE.MeshStandardMaterial({
      color: 0x050914,
      emissive: 0x1d4ed8,
      emissiveIntensity: 1.15,
      roughness: 0.2,
      metalness: 0.24,
    })
  );
  screen.position.set(0, 0.35, -0.15);
  desk.add(screen);

  const monitorFrame = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 1.24, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x020617, roughness: 0.28, metalness: 0.26 })
  );
  monitorFrame.position.set(0, 0.35, -0.19);
  desk.add(monitorFrame);
  desk.add(screen);

  const screenGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 0.82),
    new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.42 })
  );
  screenGlow.position.set(0, 0.35, -0.095);
  desk.add(screenGlow);

  const codeLineMaterial = new THREE.MeshBasicMaterial({ color: 0xf5f7fb });
  for (let i = 0; i < 5; i += 1) {
    const line = new THREE.Mesh(new THREE.BoxGeometry(0.85 - i * 0.08, 0.025, 0.012), codeLineMaterial);
    line.position.set(-0.25 + i * 0.05, 0.62 - i * 0.15, -0.045);
    desk.add(line);
  }

  const stand = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.55, 0.12),
    new THREE.MeshStandardMaterial({ color: 0x8fb7ff, roughness: 0.32, metalness: 0.35 })
  );
  stand.position.set(0, -0.28, -0.14);
  desk.add(stand);

  const keyboard = new THREE.Mesh(
    new THREE.BoxGeometry(1.48, 0.08, 0.42),
    new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.42, metalness: 0.18 })
  );
  keyboard.position.set(0, -0.28, 0.38);
  desk.add(keyboard);

  const keyMaterial = new THREE.MeshBasicMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.72 });
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 9; col += 1) {
      const key = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.012, 0.045), keyMaterial);
      key.position.set(-0.48 + col * 0.12, -0.23, 0.24 + row * 0.09);
      desk.add(key);
    }
  }

  const mouse = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 24, 12),
    new THREE.MeshStandardMaterial({ color: 0xff746b, roughness: 0.28, metalness: 0.2 })
  );
  mouse.scale.set(1.2, 0.36, 0.82);
  mouse.position.set(1.03, -0.24, 0.36);
  desk.add(mouse);

  const tower = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.92, 0.58),
    new THREE.MeshStandardMaterial({ color: 0x0b1220, roughness: 0.32, metalness: 0.22 })
  );
  tower.position.set(1.48, 0.02, -0.18);
  desk.add(tower);

  const towerLight = new THREE.Mesh(
    new THREE.BoxGeometry(0.035, 0.55, 0.02),
    new THREE.MeshBasicMaterial({ color: 0x35e2d0, transparent: true, opacity: 0.85 })
  );
  towerLight.position.set(1.27, 0.04, 0.12);
  desk.add(towerLight);

  const lampStand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.025, 0.72, 16),
    new THREE.MeshStandardMaterial({ color: 0x8fb7ff, roughness: 0.28, metalness: 0.5 })
  );
  lampStand.position.set(-1.36, 0.01, -0.32);
  lampStand.rotation.z = -0.45;
  desk.add(lampStand);

  const lampHead = new THREE.Mesh(
    new THREE.ConeGeometry(0.18, 0.22, 24),
    new THREE.MeshStandardMaterial({ color: 0x1d4ed8, emissive: 0x1d4ed8, emissiveIntensity: 0.45, roughness: 0.25 })
  );
  lampHead.position.set(-1.62, 0.34, -0.32);
  lampHead.rotation.z = 0.92;
  desk.add(lampHead);

  const coder = new THREE.Group();
  coder.position.set(-0.62, -0.78, 0.92);
  coder.rotation.y = 0.18;

  const hoodieMaterial = new THREE.MeshStandardMaterial({
    color: 0x020617,
    emissive: 0x0f766e,
    emissiveIntensity: 0.2,
    roughness: 0.46,
    metalness: 0.06,
  });
  const skinMaterial = new THREE.MeshStandardMaterial({
    color: 0xf2b68a,
    roughness: 0.5,
    metalness: 0.02,
  });
  const darkMaterial = new THREE.MeshStandardMaterial({
    color: 0x080b12,
    roughness: 0.42,
    metalness: 0.12,
  });
  const glowMaterial = new THREE.MeshBasicMaterial({
    color: 0x8fb7ff,
    transparent: true,
    opacity: 0.55,
  });

  const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.85, 0.12), darkMaterial);
  chairBack.position.set(0, 0.45, 0.28);
  coder.add(chairBack);

  const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.14, 0.62), darkMaterial);
  chairSeat.position.set(0, -0.06, 0.18);
  coder.add(chairSeat);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.42, 8, 18), hoodieMaterial);
  torso.position.set(0, 0.5, 0);
  torso.rotation.x = -0.16;
  coder.add(torso);

  const hood = new THREE.Mesh(
    new THREE.TorusGeometry(0.255, 0.055, 16, 48),
    new THREE.MeshStandardMaterial({ color: 0x020617, roughness: 0.48, metalness: 0.06 })
  );
  hood.position.set(0, 0.92, -0.02);
  hood.rotation.x = Math.PI / 2;
  hood.scale.set(1.05, 0.82, 0.9);
  coder.add(hood);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.23, 28, 18), skinMaterial);
  head.position.set(0, 1.02, -0.03);
  coder.add(head);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.16, 16), skinMaterial);
  neck.position.set(0, 0.78, -0.02);
  coder.add(neck);

  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.245, 28, 12), darkMaterial);
  hair.scale.set(1, 0.55, 0.95);
  hair.position.set(0, 1.15, -0.035);
  coder.add(hair);

  const headphoneBand = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.018, 8, 32, Math.PI), darkMaterial);
  headphoneBand.position.set(0, 1.08, -0.03);
  headphoneBand.rotation.z = Math.PI;
  coder.add(headphoneBand);

  const leftEar = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), darkMaterial);
  leftEar.scale.set(0.55, 1, 0.35);
  leftEar.position.set(-0.24, 1.02, -0.03);
  coder.add(leftEar);

  const rightEar = leftEar.clone();
  rightEar.position.x = 0.24;
  coder.add(rightEar);

  const eyeMaterial = new THREE.MeshBasicMaterial({ color: 0x020617 });
  const leftEye = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), eyeMaterial);
  leftEye.position.set(-0.07, 1.04, -0.245);
  coder.add(leftEye);

  const rightEye = leftEye.clone();
  rightEye.position.x = 0.07;
  coder.add(rightEye);

  const faceGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.32, 0.16),
    new THREE.MeshBasicMaterial({ color: 0x35e2d0, transparent: true, opacity: 0.22 })
  );
  faceGlow.position.set(0, 0.98, -0.255);
  coder.add(faceGlow);

  const visor = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.045, 0.018),
    new THREE.MeshBasicMaterial({
      color: 0x35e2d0,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
    })
  );
  visor.position.set(0, 1.04, -0.255);
  coder.add(visor);

  const mask = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.08, 0.014),
    new THREE.MeshStandardMaterial({ color: 0x020617, roughness: 0.42, metalness: 0.1 })
  );
  mask.position.set(0, 0.92, -0.255);
  coder.add(mask);

  const hoodieCordMaterial = new THREE.MeshBasicMaterial({ color: 0x67e8f9 });
  const leftCord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.32, 8), hoodieCordMaterial);
  leftCord.position.set(-0.08, 0.58, -0.25);
  leftCord.rotation.x = 0.16;
  coder.add(leftCord);

  const rightCord = leftCord.clone();
  rightCord.position.x = 0.08;
  coder.add(rightCord);

  const leftArm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.82, 16), hoodieMaterial);
  leftArm.position.set(-0.42, 0.36, -0.2);
  leftArm.rotation.set(1.18, 0.18, -0.84);
  coder.add(leftArm);

  const rightArm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.82, 16), hoodieMaterial);
  rightArm.position.set(0.38, 0.34, -0.2);
  rightArm.rotation.set(1.12, -0.18, 0.84);
  coder.add(rightArm);

  const leftHand = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), skinMaterial);
  leftHand.position.set(-0.68, 0.04, -0.42);
  coder.add(leftHand);

  const rightHand = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), skinMaterial);
  rightHand.position.set(0.62, 0.02, -0.42);
  coder.add(rightHand);

  const laptopBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.78, 0.045, 0.5),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.28, metalness: 0.28 })
  );
  laptopBase.position.set(0, -0.01, -0.44);
  coder.add(laptopBase);

  const laptopScreen = new THREE.Mesh(
    new THREE.BoxGeometry(0.78, 0.5, 0.035),
    new THREE.MeshStandardMaterial({
      color: 0x020817,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.65,
      roughness: 0.2,
      metalness: 0.2,
    })
  );
  laptopScreen.position.set(0, 0.28, -0.66);
  laptopScreen.rotation.x = -0.18;
  coder.add(laptopScreen);

  const laptopGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.34), glowMaterial);
  laptopGlow.position.set(0, 0.28, -0.638);
  laptopGlow.rotation.x = -0.18;
  coder.add(laptopGlow);

  const terminalTextMaterial = new THREE.MeshBasicMaterial({ color: 0x35e2d0 });
  for (let i = 0; i < 4; i += 1) {
    const terminalLine = new THREE.Mesh(new THREE.BoxGeometry(0.42 - i * 0.04, 0.012, 0.008), terminalTextMaterial);
    terminalLine.position.set(-0.07 + i * 0.025, 0.38 - i * 0.07, -0.616);
    terminalLine.rotation.x = -0.18;
    coder.add(terminalLine);
  }

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(1.35, 48),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.34 })
  );
  shadow.position.set(0, -0.83, 0.06);
  shadow.rotation.x = -Math.PI / 2;
  coder.add(shadow);

  desk.add(coder);

  group.add(desk);

  const sparkleGeometry = new THREE.BufferGeometry();
  const sparklePositions = [];
  for (let i = 0; i < 170; i += 1) {
    sparklePositions.push(
      (Math.random() - 0.5) * 11,
      (Math.random() - 0.5) * 6.2,
      (Math.random() - 0.5) * 5 - 1.5
    );
  }
  sparkleGeometry.setAttribute("position", new THREE.Float32BufferAttribute(sparklePositions, 3));
  const sparkles = new THREE.Points(
    sparkleGeometry,
    new THREE.PointsMaterial({
      color: 0x93c5fd,
      size: 0.045,
      transparent: true,
      opacity: 0.86,
      depthWrite: false,
    })
  );
  scene.add(sparkles);

  scene.add(new THREE.AmbientLight(0x9fc5ff, 2.35));
  const key = new THREE.DirectionalLight(0xdbeafe, 4.8);
  key.position.set(3, 5, 4);
  scene.add(key);

  const rim = new THREE.PointLight(0x2563eb, 36, 22);
  rim.position.set(-3, -1, 4);
  scene.add(rim);

  const cyanLight = new THREE.PointLight(0x35e2d0, 24, 10);
  cyanLight.position.set(4.2, 1.6, 2.4);
  scene.add(cyanLight);

  const blueWash = new THREE.PointLight(0x60a5fa, 30, 18);
  blueWash.position.set(0, 2.8, 3.4);
  scene.add(blueWash);

  const lampLight = new THREE.PointLight(0x93c5fd, 10, 5);
  lampLight.position.set(1.2, -0.82, 1.7);
  scene.add(lampLight);

  const screenLight = new THREE.PointLight(0x60a5fa, 24, 8);
  screenLight.position.set(2.6, -0.8, 2.2);
  scene.add(screenLight);

  const onPointerMove = (event) => {
    pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
    pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
  };

  const onResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  };

  const animate = () => {
    const elapsed = clock.getElapsedTime();
    group.rotation.y = elapsed * 0.1 + pointer.x * 0.15;
    group.rotation.x = pointer.y * 0.07;
    heroCore.rotation.x = elapsed * 0.46;
    heroCore.rotation.y = elapsed * 0.34;
    particleGroup.rotation.y = elapsed * 0.045 + pointer.x * 0.05;
    particleGroup.rotation.x = pointer.y * 0.025;
    networkLines.material.opacity = 0.18 + Math.sin(elapsed * 1.8) * 0.08;
    particleField.material.opacity = 0.68 + Math.sin(elapsed * 2.2) * 0.16;
    pulseRings.forEach((ring, index) => {
      const pulse = (Math.sin(elapsed * 1.4 + index) + 1) * 0.5;
      ring.scale.setScalar(0.85 + pulse * 1.35);
      ring.material.opacity = 0.08 + (1 - pulse) * 0.24;
      ring.rotation.z = elapsed * 0.18 + index;
    });
    const positions = particleGeometry.attributes.position.array;
    const lines = networkGeometry.attributes.position.array;

    networkPoints.forEach((point, index) => {
      const offset = index * 3;
      positions[offset] = point.baseX + Math.sin(elapsed * point.speed + point.phase) * 0.18;
      positions[offset + 1] = point.baseY + Math.cos(elapsed * point.speed * 0.8 + point.phase) * 0.14;
      positions[offset + 2] = point.baseZ + Math.sin(elapsed * point.speed * 0.55 + point.phase) * 0.16;
    });

    linePairs.forEach(([from, to], index) => {
      const lineOffset = index * 6;
      const fromOffset = from * 3;
      const toOffset = to * 3;
      lines[lineOffset] = positions[fromOffset];
      lines[lineOffset + 1] = positions[fromOffset + 1];
      lines[lineOffset + 2] = positions[fromOffset + 2];
      lines[lineOffset + 3] = positions[toOffset];
      lines[lineOffset + 4] = positions[toOffset + 1];
      lines[lineOffset + 5] = positions[toOffset + 2];
    });

    particleGeometry.attributes.position.needsUpdate = true;
    networkGeometry.attributes.position.needsUpdate = true;
    desk.rotation.y = -0.28 + Math.sin(elapsed * 0.8) * 0.025;
    coder.position.y = -0.78 + Math.sin(elapsed * 1.4) * 0.018;
    leftArm.rotation.z = -0.84 + Math.sin(elapsed * 5.4) * 0.045;
    rightArm.rotation.z = 0.84 + Math.cos(elapsed * 5.1) * 0.045;
    laptopGlow.material.opacity = 0.42 + Math.sin(elapsed * 3.2) * 0.16;
    visor.material.opacity = 0.68 + Math.sin(elapsed * 5.2) * 0.24;
    screenGlow.material.opacity = 0.32 + Math.sin(elapsed * 2.8) * 0.08;
    towerLight.material.opacity = 0.62 + Math.sin(elapsed * 4.2) * 0.23;
    sparkles.rotation.y = elapsed * 0.035;
    sparkles.material.opacity = 0.62 + Math.sin(elapsed * 2.4) * 0.22;

    renderer.render(scene, camera);
    frameId = requestAnimationFrame(animate);
  };

  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("resize", onResize);
  animate();

  return {
    destroy() {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      particleGeometry.dispose();
      particleField.material.dispose();
      networkGeometry.dispose();
      networkLines.material.dispose();
      pulseGeometry.dispose();
      pulseRings.forEach((ring) => ring.material.dispose());
      heroCoreGeometry.dispose();
      scene.traverse((object) => {
        if (object.isMesh) {
          object.geometry.dispose();
          object.material.dispose();
        }
      });
      sparkleGeometry.dispose();
      sparkles.material.dispose();
      codeLineMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    },
  };
}
