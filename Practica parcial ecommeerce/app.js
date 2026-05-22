/* =============================================
   app.js  —  Lógica Vue 3 de FarmaVida
   ============================================= */

const { createApp } = Vue;

createApp({
  // ---- DATOS ----
  data() {
    return {
      // Búsqueda
      busqueda: '',

      // Categoría activa (null = todas)
      categoriaActiva: null,

      // Panel carrito
      mostrarCarrito: false,

      // Notificación temporal
      toast: { visible: false, mensaje: '' },

      // Formulario de contacto
      contacto: { nombre: '', email: '', mensaje: '' },

      // Categorías disponibles
      categorias: [
        { id: 'medicamentos', nombre: 'Medicamentos',  icono: 'bi-capsule'         },
        { id: 'vitaminas',    nombre: 'Vitaminas',     icono: 'bi-hearts'          },
        { id: 'cuidado',      nombre: 'Cuidado personal', icono: 'bi-droplet-half' },
        { id: 'bebe',         nombre: 'Bebé',          icono: 'bi-balloon-heart'   },
      ],

      // Carrito de compras
      carrito: [],

      // Catálogo de productos
      productos: [
        {
          id: 1,
          nombre: 'Ibuprofeno 400mg',
          descripcion: 'Analgésico y antiinflamatorio. Caja x 20 tabletas.',
          categoria: 'medicamentos',
          precio: 12500,
          precioAntes: null,
          descuento: null,
          emoji: '💊',
        },
        {
          id: 2,
          nombre: 'Vitamina C 1000mg',
          descripcion: 'Refuerza el sistema inmune. Frasco x 30 tabletas efervescentes.',
          categoria: 'vitaminas',
          precio: 18900,
          precioAntes: 22000,
          descuento: 14,
          emoji: '🍊',
        },
        {
          id: 3,
          nombre: 'Acetaminofén 500mg',
          descripcion: 'Alivio del dolor y la fiebre. Caja x 10 tabletas.',
          categoria: 'medicamentos',
          precio: 5800,
          precioAntes: null,
          descuento: null,
          emoji: '💉',
        },
        {
          id: 4,
          nombre: 'Crema Hidratante',
          descripcion: 'Hidratación profunda 24 horas. Piel seca y sensible. 200ml.',
          categoria: 'cuidado',
          precio: 34500,
          precioAntes: 45000,
          descuento: 23,
          emoji: '🧴',
        },
        {
          id: 5,
          nombre: 'Omeprazol 20mg',
          descripcion: 'Para gastritis y acidez estomacal. Caja x 14 cápsulas.',
          categoria: 'medicamentos',
          precio: 16200,
          precioAntes: null,
          descuento: null,
          emoji: '🫙',
        },
        {
          id: 6,
          nombre: 'Complejo B',
          descripcion: 'Vitaminas del grupo B para energía y concentración. Frasco x 60.',
          categoria: 'vitaminas',
          precio: 24800,
          precioAntes: null,
          descuento: null,
          emoji: '⚡',
        },
        {
          id: 7,
          nombre: 'Pañales Talla M',
          descripcion: 'Pack x 30 unidades. Máxima absorción y suavidad.',
          categoria: 'bebe',
          precio: 48000,
          precioAntes: 56000,
          descuento: 14,
          emoji: '👶',
        },
        {
          id: 8,
          nombre: 'Protector Solar SPF50',
          descripcion: 'Protección solar alta para todo tipo de piel. 100ml.',
          categoria: 'cuidado',
          precio: 29900,
          precioAntes: null,
          descuento: null,
          emoji: '☀️',
        },
        {
          id: 9,
          nombre: 'Loratadina 10mg',
          descripcion: 'Antihistamínico para alergias. Caja x 10 tabletas.',
          categoria: 'medicamentos',
          precio: 8700,
          precioAntes: null,
          descuento: null,
          emoji: '🌼',
        },
        {
          id: 10,
          nombre: 'Vitamina D3 2000UI',
          descripcion: 'Apoya huesos, músculos e inmunidad. Frasco x 60 cápsulas.',
          categoria: 'vitaminas',
          precio: 32000,
          precioAntes: 38000,
          descuento: 16,
          emoji: '🌟',
        },
        {
          id: 11,
          nombre: 'Leche en Polvo para Bebé',
          descripcion: 'Fórmula infantil enriquecida. Lata x 400g.',
          categoria: 'bebe',
          precio: 65000,
          precioAntes: null,
          descuento: null,
          emoji: '🍼',
        },
        {
          id: 12,
          nombre: 'Shampoo Anticaspa',
          descripcion: 'Control de caspa y sebo. Uso diario. Frasco 400ml.',
          categoria: 'cuidado',
          precio: 22300,
          precioAntes: null,
          descuento: null,
          emoji: '🧼',
        },
      ],
    };
  },

  // ---- PROPIEDADES CALCULADAS ----
  computed: {
    // Productos filtrados por búsqueda + categoría
    productosFiltrados() {
      let lista = this.productos;

      if (this.categoriaActiva) {
        lista = lista.filter(p => p.categoria === this.categoriaActiva);
      }

      if (this.busqueda.trim()) {
        const q = this.busqueda.toLowerCase();
        lista = lista.filter(p =>
          p.nombre.toLowerCase().includes(q) ||
          p.descripcion.toLowerCase().includes(q)
        );
      }

      return lista;
    },

    // Total de ítems en el carrito
    totalItems() {
      return this.carrito.reduce((acc, item) => acc + item.cantidad, 0);
    },

    // Precio total del carrito
    totalPrecio() {
      return this.carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
    },
  },

  // ---- MÉTODOS ----
  methods: {
    // Filtrar por categoría (toggle)
    filtrarCategoria(id) {
      this.categoriaActiva = this.categoriaActiva === id ? null : id;
    },

    // Agregar producto al carrito
    agregarCarrito(producto) {
      const existe = this.carrito.find(i => i.id === producto.id);
      if (existe) {
        existe.cantidad++;
      } else {
        this.carrito.push({ ...producto, cantidad: 1 });
      }
      this.mostrarToast(`${producto.nombre} agregado al carrito ✓`);
    },

    // Cambiar cantidad (delta: +1 ó -1)
    cambiarCantidad(item, delta) {
      item.cantidad += delta;
      if (item.cantidad <= 0) {
        this.eliminarItem(item);
      }
    },

    // Eliminar del carrito
    eliminarItem(item) {
      this.carrito = this.carrito.filter(i => i.id !== item.id);
    },

    // Finalizar compra (simulado)
    finalizarCompra() {
      this.carrito = [];
      this.mostrarCarrito = false;
      this.mostrarToast('¡Compra realizada con éxito! Gracias por elegir FarmaVida 🎉');
    },

    // Enviar formulario de contacto (simulado)
    enviarContacto() {
      const { nombre, email, mensaje } = this.contacto;
      if (!nombre.trim() || !email.trim() || !mensaje.trim()) {
        this.mostrarToast('Por favor completa todos los campos.');
        return;
      }
      this.contacto = { nombre: '', email: '', mensaje: '' };
      this.mostrarToast(`¡Mensaje enviado, ${nombre}! Te contactaremos pronto.`);
    },

    // Toast de notificación
    mostrarToast(msg) {
      this.toast.mensaje = msg;
      this.toast.visible  = true;
      clearTimeout(this._toastTimer);
      this._toastTimer = setTimeout(() => {
        this.toast.visible = false;
      }, 3000);
    },
  },
}).mount('#app');