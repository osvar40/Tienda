// IMPORTACIONES NECESARIAS
const express = require('express');        // Framework web
const cors = require('cors');              // Cross-Origin Resource Sharing
require('dotenv').config();                // Variables de entorno

// CREAR APLICACIÓN EXPRESS
const app = express();
const PORT = process.env.PORT || 5000;    // Puerto del servidor

// MIDDLEWARE GLOBAL
app.use(cors());
app.use(express.json());
// Importar configuración de base de datos
const connectDB = require('./config/database');

// Conectar a MongoDB Atlas (esto probará la conexión)
connectDB();

// DATOS DE EJEMPLO (Simulación de base de datos)
const productos = [
  {
    id: 1,
    name: "HoloGlass X1",
    price: 5999000, // COP
    image: "https://images.unsplash.com/photo-1722462438487-f11e032806e7?q=80&w=715&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Realidad Aumentada",
    description: "Gafas holográficas con integración AR/VR, diseño ultraligero y conectividad 6G.",
    stock: 15,
    rating: 4.9,
    reviewCount: 212
  },
  {
    id: 2,
    name: "AuroraPad Pro",
    price: 4299000, // COP
    image: "https://media.istockphoto.com/id/2177288498/photo/mockup-of-tablet-screen-with-keyboard-and-screen-close-up-isolated-on-color-background.jpg?s=2048x2048&w=is&k=20&c=l-2ND7KJrESL9Jg4OUw2ku42hHWam4qzfQ7paS-U_AM=",
    category: "Tablets Futuristas",
    description: "Tablet holográfica con pantalla 3D sin gafas y batería de grafeno de 48h.",
    stock: 9,
    rating: 4.8,
    reviewCount: 156
  },
  {
    id: 3,
    name: "NeonBuds Z",
    price: 1699000, // COP
    image: "https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YXVkaWZvbm9zJTIwZnV0dXJpc3Rhc3xlbnwwfHwwfHx8MA%3D%3D",
    category: "Audio Premium",
    description: "Auriculares inalámbricos con cancelación cuántica de ruido y sonido inmersivo 360°.",
    stock: 27,
    rating: 4.7,
    reviewCount: 321
  },
  {
    id: 4,
    name: "HoloWatch Prime",
    price: 2899000, // COP
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=600&fit=crop",
    category: "Wearables",
    description: "Reloj inteligente con proyección holográfica y monitoreo biométrico avanzado.",
    stock: 18,
    rating: 4.6,
    reviewCount: 178
  },
  {
    id: 5,
    name: "Quantum Laptop X",
    price: 7999000, // COP
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&h=600&fit=crop",
    category: "Computación",
    description: "Portátil premium con procesador cuántico híbrido y pantalla holográfica expandible.",
    stock: 6,
    rating: 4.9,
    reviewCount: 97
  },
  {
    id: 6,
    name: "Lumen Speaker",
    price: 2099000, // COP
    image: "https://plus.unsplash.com/premium_photo-1729708654598-f0e68d8bd0bf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8THVtZW4lMjBTcGVha2VyfGVufDB8fDB8fHww",
    category: "Audio Futurista",
    description: "Altavoz inteligente con proyección 3D y sonido envolvente holográfico.",
    stock: 34,
    rating: 4.5,
    reviewCount: 245
  },
  {
    id: 7,
    name: "HoloDesk Infinity",
    price: 5599000, // COP
    image: "https://media.istockphoto.com/id/1490300476/es/foto/espacio-de-trabajo-de-computadora-aislado-%C3%BAnico-en-un-podio-de-madera-con-monitor-de-pantalla.webp?a=1&b=1&s=612x612&w=0&k=20&c=gm6spnPI-d2QwoVU_HB2w2Mc-kVpPfmWfKj_iT3UPI4=",
    category: "Oficina Futurista",
    description: "Escritorio inteligente con superficie táctil holográfica y asistentes de IA integrados.",
    stock: 7,
    rating: 4.8,
    reviewCount: 132
  },
  {
    id: 8,
    name: "Nebula Drone 5K",
    price: 3799000, // COP
    image: "https://images.unsplash.com/photo-1662348316911-d6aef85f8560?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TmVidWxhJTIwRHJvbmUlMjA1S3xlbnwwfHwwfHx8MA%3D%3D",
    category: "Drones",
    description: "Drone con cámara 5K holográfica, vuelo autónomo y transmisión en tiempo real AR.",
    stock: 12,
    rating: 4.7,
    reviewCount: 201
  },
  {
    id: 9,
    name: "Prism VR Hub",
    price: 4899000, // COP
    image: "https://images.unsplash.com/photo-1605902711622-cfb43c4437b5?w=800&h=600&fit=crop",
    category: "Realidad Virtual",
    description: "Centro de realidad virtual holográfica con sensores de movimiento y guantes hápticos.",
    stock: 10,
    rating: 4.9,
    reviewCount: 154
  },
  {
    id: 10,
    name: "Stellar Car HUD",
    price: 2499000, // COP
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop",
    category: "Automotriz Futurista",
    description: "Pantalla holográfica para autos con navegación AR y proyección de seguridad en 3D.",
    stock: 20,
    rating: 4.6,
    reviewCount: 178
  },
  {
    id: 11,
    name: "HoloCube Projector",
    price: 3299000, // COP
    image: "https://media.istockphoto.com/id/1352421412/photo/circuit-cube-float-in-the-air-3d-rendering.jpg?s=2048x2048&w=is&k=20&c=Jeq9VBarzOmA2VWiT2QujViYtUPArWsx2iwRts_fDg0=",
    category: "Proyección 3D",
    description: "Proyector holográfico cúbico de 360° con control por gestos y realidad mixta.",
    stock: 14,
    rating: 4.8,
    reviewCount: 207
  },
  {
    id: 13,
    name: "CyberPen X",
    price: 899000, // COP
    image: "https://media.istockphoto.com/id/1127218797/photo/high-tech-pregnancy-test-with-screen-3d-illustration.jpg?s=2048x2048&w=is&k=20&c=5o0TfHzXMu0T2xxFca8tEEA3eaiDaM3hwD7uoukIKnE=",
    category: "Accesorios Tech",
    description: "Bolígrafo holográfico con proyección 3D de notas y sincronización en la nube.",
    stock: 40,
    rating: 4.5,
    reviewCount: 98
  }
];


// RUTAS DE LA API

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ 
    message: '🛍️ Backend funcionando!',
    timestamp: new Date().toISOString()
  });
});

// Ruta para obtener todos los productos
app.get('/api/products', (req, res) => {
  try {
    res.json(productos);
  } catch (error) {
    res.status(500).json({ 
      error: error.message,
      message: 'Error al obtener productos'
    });
  }
});

// Ruta para agregar un producto
app.post('/api/products', (req, res) => {
  try {
    const { name, price, image, category } = req.body;
    
    if (!name || !price) {
      return res.status(400).json({ message: 'Nombre y precio son obligatorios' });
    }

    const newProduct = {
      id: productos.length + 1,
      name,
      price: parseFloat(price),
      image: image || 'https://via.placeholder.com/400',
      category: category || 'General'
    };

    productos.push(newProduct);
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(400).json({ 
      error: error.message,
      message: 'Error al crear producto'
    });
  }
});

// Ruta de información de MongoDB Atlas (NUEVA)
app.get('/api/db-info', (req, res) => {
  const mongoose = require('mongoose');
  
  if (mongoose.connection.readyState === 1) {
    res.json({
      connected: true,
      database: mongoose.connection.name,
      host: mongoose.connection.host,
      port: mongoose.connection.port,
      readyState: mongoose.connection.readyState,
      readyStateText: 'Connected to MongoDB Atlas',
      productsInMemory: productos.length
    });
  } else {
    res.status(500).json({
      connected: false,
      readyState: mongoose.connection.readyState,
      readyStateText: 'Disconnected from MongoDB Atlas'
    });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor Express corriendo en puerto ${PORT}`);
  console.log(`🌐 Frontend: http://localhost:3000`);
  console.log(`📊 API: http://localhost:${PORT}/api/products`);
  console.log(`❤️  Health: http://localhost:${PORT}/health`);
  console.log(`🗃️  DB Info: http://localhost:${PORT}/api/db-info`);
  console.log(`📝 Entorno: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🛍️  Productos en memoria: ${productos.length}`);
});