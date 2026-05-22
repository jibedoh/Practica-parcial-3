/* =============================================
   three-scene.js – Escena Three.js para el Hero
   Partículas flotantes sobre el fondo verde
   ============================================= */

function initThreeScene() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  /* ---- Renderer ---- */
  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,          // fondo transparente (el CSS pone el gradiente)
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);

  /* ---- Escena y cámara ---- */
  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    60,
    canvas.clientWidth / canvas.clientHeight,
    0.1,
    1000
  );
  camera.position.z = 18;

  /* ---- Partículas (cruces / píldoras) ---- */
  const PARTICLE_COUNT = 120;

  // Geometría de esferas pequeñas para simular píldoras
  const geo  = new THREE.SphereGeometry(0.18, 6, 6);
  const mat  = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 });

  const particles = [];

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const mesh = new THREE.Mesh(geo, mat.clone());

    // Posición aleatoria dentro del frustum visible
    mesh.position.set(
      (Math.random() - 0.5) * 40,
      (Math.random() - 0.5) * 24,
      (Math.random() - 0.5) * 12
    );

    // Escala aleatoria para dar variedad de tamaños
    const s = 0.4 + Math.random() * 1.4;
    mesh.scale.set(s, s * 0.45, s * 0.45);  // forma ovalada = pastilla

    // Rotación inicial aleatoria
    mesh.rotation.z = Math.random() * Math.PI;

    // Velocidad individual de movimiento y rotación
    mesh.userData = {
      vx: (Math.random() - 0.5) * 0.012,
      vy: (Math.random() - 0.5) * 0.008,
      vr: (Math.random() - 0.5) * 0.01,
      opacity: 0.15 + Math.random() * 0.35,
    };

    mesh.material.opacity = mesh.userData.opacity;

    scene.add(mesh);
    particles.push(mesh);
  }

  /* ---- Líneas de conexión (efecto malla) ---- */
  const lineMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.06 });
  const lineGeo  = new THREE.BufferGeometry();
  const linePositions = new Float32Array(PARTICLE_COUNT * 6); // 2 puntos * 3 coords por línea
  lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));

  // Sólo conectamos partículas vecinas para no sobrecargar
  const linesMesh = new THREE.LineSegments(lineGeo, lineMat);
  scene.add(linesMesh);

  /* ---- Anillo giratorio decorativo ---- */
  const ringGeo  = new THREE.TorusGeometry(7, 0.04, 8, 80);
  const ringMat  = new THREE.MeshBasicMaterial({ color: 0xaaffcc, transparent: true, opacity: 0.12 });
  const ring1 = new THREE.Mesh(ringGeo, ringMat);
  ring1.rotation.x = Math.PI / 4;
  scene.add(ring1);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(10, 0.025, 8, 80),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.07 })
  );
  ring2.rotation.x = -Math.PI / 6;
  ring2.rotation.y =  Math.PI / 5;
  scene.add(ring2);

  /* ---- Animación ---- */
  let frameId;

  function animate() {
    frameId = requestAnimationFrame(animate);

    // Mover partículas
    particles.forEach(p => {
      p.position.x += p.userData.vx;
      p.position.y += p.userData.vy;
      p.rotation.z  += p.userData.vr;

      // Rebote en bordes del frustum visible
      if (p.position.x >  22) p.userData.vx *= -1;
      if (p.position.x < -22) p.userData.vx *= -1;
      if (p.position.y >  13) p.userData.vy *= -1;
      if (p.position.y < -13) p.userData.vy *= -1;
    });

    // Girar anillos
    ring1.rotation.z += 0.0015;
    ring2.rotation.z -= 0.001;
    ring2.rotation.y += 0.0008;

    renderer.render(scene, camera);
  }

  animate();

  /* ---- Responsive: ajustar tamaño al cambiar ventana ---- */
  function onResize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  window.addEventListener('resize', onResize);

  /* ---- Exponer función de limpieza (buena práctica) ---- */
  window._threeCleanup = () => {
    cancelAnimationFrame(frameId);
    window.removeEventListener('resize', onResize);
    renderer.dispose();
  };
}