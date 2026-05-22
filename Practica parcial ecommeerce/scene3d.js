/* =============================================
   three-hero.js
   Fondo animado con Three.js para el Hero.
   Crea partículas flotantes (cruces/puntos)
   que simulan el ambiente de farmacia.
   ============================================= */

(function () {
  // Esperamos a que el DOM esté listo
  window.addEventListener('DOMContentLoaded', function () {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;

    // --- Escena, Cámara, Renderer ---
    const scene    = new THREE.Scene();
    const camera   = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setClearColor(0x2e7d52, 1); // Verde principal de fondo

    // --- Partículas (esferas pequeñas) ---
    const particulas = [];
    const geometria  = new THREE.SphereGeometry(0.06, 6, 6);

    const colores = [0xa8e6c0, 0xffffff, 0x4caf7d, 0xff6b35];

    for (let i = 0; i < 80; i++) {
      const material = new THREE.MeshBasicMaterial({
        color: colores[Math.floor(Math.random() * colores.length)],
        transparent: true,
        opacity: Math.random() * 0.5 + 0.2
      });

      const mesh = new THREE.Mesh(geometria, material);

      // Posición aleatoria
      mesh.position.x = (Math.random() - 0.5) * 16;
      mesh.position.y = (Math.random() - 0.5) * 8;
      mesh.position.z = (Math.random() - 0.5) * 4;

      // Velocidad individual
      mesh.userData.velocidad = {
        x: (Math.random() - 0.5) * 0.004,
        y: (Math.random() - 0.5) * 0.004
      };

      scene.add(mesh);
      particulas.push(mesh);
    }

    // --- Cruz de farmacia (líneas) ---
    function crearCruz(x, y, z, escala, color) {
      const mat  = new THREE.LineBasicMaterial({ color: color, transparent: true, opacity: 0.35 });
      const gH   = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-0.4 * escala, 0, 0),
        new THREE.Vector3( 0.4 * escala, 0, 0)
      ]);
      const gV   = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, -0.4 * escala, 0),
        new THREE.Vector3(0,  0.4 * escala, 0)
      ]);
      const lineH = new THREE.Line(gH, mat);
      const lineV = new THREE.Line(gV, mat);
      const grupo = new THREE.Group();
      grupo.add(lineH, lineV);
      grupo.position.set(x, y, z);
      grupo.userData.velocidad = { x: (Math.random() - 0.5) * 0.003, y: (Math.random() - 0.5) * 0.003 };
      return grupo;
    }

    const cruces = [];
    for (let i = 0; i < 12; i++) {
      const cruz = crearCruz(
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 2,
        Math.random() * 1.2 + 0.5,
        0xa8e6c0
      );
      scene.add(cruz);
      cruces.push(cruz);
    }

    // --- Resize handler ---
    window.addEventListener('resize', function () {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    });

    // --- Loop de animación ---
    function animar() {
      requestAnimationFrame(animar);

      // Mover partículas
      particulas.forEach(function (p) {
        p.position.x += p.userData.velocidad.x;
        p.position.y += p.userData.velocidad.y;

        // Rebotar en bordes
        if (Math.abs(p.position.x) > 8)  p.userData.velocidad.x *= -1;
        if (Math.abs(p.position.y) > 4.5) p.userData.velocidad.y *= -1;
      });

      // Mover cruces y rotarlas
      cruces.forEach(function (c) {
        c.position.x += c.userData.velocidad.x;
        c.position.y += c.userData.velocidad.y;
        c.rotation.z += 0.004;

        if (Math.abs(c.position.x) > 8)   c.userData.velocidad.x *= -1;
        if (Math.abs(c.position.y) > 4.5)  c.userData.velocidad.y *= -1;
      });

      renderer.render(scene, camera);
    }

    animar();
  });
})();