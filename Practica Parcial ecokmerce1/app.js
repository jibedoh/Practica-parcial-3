/* =============================================
   app.js – Lógica Vue 3 para FarmaVida
   ============================================= */

const { createApp } = Vue;

createApp({
  data() {
    return {
      /* ---- Scroll ---- */
      scrolled: false,

      /* ---- Búsqueda y filtros ---- */
      busqueda: '',
      categoriaActiva: null,

      /* ---- Carrito ---- */
      carritoAbierto: false,
      carrito: [],

      /* ---- Toast ---- */
      toastVisible: false,
      toastMsg: '',

      /* ---- Categorías ---- */
      categorias: [
        { id: 1, nombre: 'Analgésicos',   emoji: '💊' },
        { id: 2, nombre: 'Vitaminas',     emoji: '🍊' },
        { id: 3, nombre: 'Cuidado Personal', emoji: '🧴' },
        { id: 4, nombre: 'Bebés',         emoji: '👶' },
        { id: 5, nombre: 'Dermatología',  emoji: '🌿' },
        { id: 6, nombre: 'Digestivo',     emoji: '🫁' },
      ],

      /* ---- Catálogo de productos ---- */
      productos: [
        {
          id: 1,
          nombre: 'Ibuprofeno 400mg',
          descripcion: 'Analgésico y antiinflamatorio. Caja x 20 tabletas.',
          precio: 12000,
          descuento: 15,
          categoria: 'Analgésicos',
          emoji: '💊',
        },
        {
          id: 2,
          nombre: 'Vitamina C 1000mg',
          descripcion: 'Refuerza el sistema inmunológico. Frasco x 60 cápsulas.',
          precio: 28000,
          descuento: null,
          categoria: 'Vitaminas',
          emoji: '🍊',
        },
        {
          id: 3,
          nombre: 'Crema Hidratante SPF50',
          descripcion: 'Hidratación profunda con protección solar. 50ml.',
          precio: 45000,
          descuento: 10,
          categoria: 'Dermatología',
          emoji: '🧴',
        },
        {
          id: 4,
          nombre: 'Multivitamínico Infantil',
          descripcion: 'Complejo vitamínico para niños de 3 a 12 años. 30 gomitas.',
          precio: 32000,
          descuento: null,
          categoria: 'Vitaminas',
          emoji: '🌈',
        },
        {
          id: 5,
          nombre: 'Paracetamol 500mg',
          descripcion: 'Alivio rápido del dolor y la fiebre. Caja x 24 tabletas.',
          precio: 9500,
          descuento: null,
          categoria: 'Analgésicos',
          emoji: '🏥',
        },
        {
          id: 6,
          nombre: 'Pañales Premium Talla M',
          descripcion: 'Máxima absorción y suavidad para tu bebé. Paquete x 50 unidades.',
          precio: 68000,
          descuento: 20,
          categoria: 'Bebés',
          emoji: '👶',
        },
        {
          id: 7,
          nombre: 'Shampoo Anticaspa',
          descripcion: 'Limpieza profunda del cuero cabelludo. Frasco 400ml.',
          precio: 26000,
          descuento: null,
          categoria: 'Cuidado Personal',
          emoji: '🚿',
        },
        {
          id: 8,
          nombre: 'Gel Aloe Vera',
          descripcion: '100% aloe vera puro para piel sensible e irritada. 200ml.',
          precio: 22000,
          descuento: null,
          categoria: 'Dermatología',
          emoji: '🌿',
        },
        {
          id: 9,
          nombre: 'Antiácido Masticable',
          descripcion: 'Alivio inmediato de la acidez estomacal. Sabor menta. x12 tabletas.',
          precio: 15000,
          descuento: 5,
          categoria: 'Digestivo',
          emoji: '🫁',
        },
        {
          id: 10,
          nombre: 'Loción Corporal Bebé',
          descripcion: 'Hidratación delicada para la piel del bebé. Sin parabenos. 300ml.',
          precio: 38000,
          descuento: null,
          categoria: 'Bebés',
          emoji: '🍼',
        },
        {
          id: 11,
          nombre: 'Omega-3 Fish Oil',
          descripcion: 'Ácidos grasos esenciales para el corazón y el cerebro. x90 cápsulas.',
          precio: 54000,
          descuento: 12,
          categoria: 'Vitaminas',
          emoji: '🐟',
        },
        {
          id: 12,
          nombre: 'Protector Solar SPF70',
          descripcion: 'Protección máxima UVA/UVB, resistente al agua. 120ml.',
          precio: 58000,
          descuento: null,
          categoria: 'Dermatología',
          emoji: '☀️',
        },
      ],
    };
  },

  /* ---- Computed ---- */
  computed: {
    /* Filtra productos por categoría y búsqueda */
    productosFiltrados() {
      let lista = this.productos;

      if (this.categoriaActiva) {
        lista = lista.filter(p => p.categoria === this.categoriaActiva);
      }

      if (this.busqueda.trim()) {
        const q = this.busqueda.toLowerCase();
        lista = lista.filter(p =>
          p.nombre.toLowerCase().includes(q) ||
          p.descripcion.toLowerCase().includes(q) ||
          p.categoria.toLowerCase().includes(q)
        );
      }

      return lista;
    },

    /* Total de ítems en el carrito */
    totalItems() {
      return this.carrito.reduce((sum, item) => sum + item.cantidad, 0);
    },

    /* Precio total del carrito formateado */
    totalPrecio() {
      const total = this.carrito.reduce((sum, item) => {
        return sum + this.precioFinal(item) * item.cantidad;
      }, 0);
      return total.toLocaleString('es-CO');
    },
  },

  /* ---- Lifecycle ---- */
  mounted() {
    window.addEventListener('scroll', this.onScroll);
    // Iniciar Three.js una vez que Vue ha montado el DOM
    if (typeof initThreeScene === 'function') {
      initThreeScene();
    }
  },

  beforeUnmount() {
    window.removeEventListener('scroll', this.onScroll);
  },

  /* ---- Métodos ---- */
  methods: {
    /* Navbar transparente / sólida según scroll */
    onScroll() {
      this.scrolled = window.scrollY > 60;
    },

    /* Precio final aplicando descuento */
    precioFinal(prod) {
      if (!prod.descuento) return prod.precio.toLocaleString('es-CO');
      const final = Math.round(prod.precio * (1 - prod.descuento / 100));
      return final.toLocaleString('es-CO');
    },

    /* Filtrar por categoría */
    filtrarCategoria(nombre) {
      this.categoriaActiva = nombre;
      // Scroll a productos
      document.getElementById('productos').scrollIntoView({ behavior: 'smooth' });
    },

    /* Abrir / cerrar carrito lateral */
    toggleCarrito() {
      this.carritoAbierto = !this.carritoAbierto;
      // Prevenir scroll del body cuando el carrito está abierto
      document.body.style.overflow = this.carritoAbierto ? 'hidden' : '';
    },

    /* Añadir producto al carrito */
    agregarAlCarrito(prod) {
      const existente = this.carrito.find(item => item.id === prod.id);
      if (existente) {
        existente.cantidad++;
      } else {
        this.carrito.push({ ...prod, cantidad: 1 });
      }
      this.mostrarToast(`${prod.nombre} añadido`);
    },

    /* Cambiar cantidad de un ítem */
    cambiarCantidad(index, delta) {
      const item = this.carrito[index];
      item.cantidad += delta;
      if (item.cantidad <= 0) {
        this.eliminar(index);
      }
    },

    /* Eliminar ítem del carrito */
    eliminar(index) {
      this.carrito.splice(index, 1);
    },

    /* Vaciar carrito completo */
    vaciarCarrito() {
      this.carrito = [];
    },

    /* Simular checkout */
    checkout() {
      if (this.carrito.length === 0) return;
      this.vaciarCarrito();
      this.toggleCarrito();
      this.mostrarToast('¡Compra realizada con éxito! 🎉');
    },

    /* Toast de confirmación */
    mostrarToast(msg) {
      this.toastMsg = msg;
      this.toastVisible = true;
      clearTimeout(this._toastTimer);
      this._toastTimer = setTimeout(() => {
        this.toastVisible = false;
      }, 2800);
    },
  },
}).mount('#app');