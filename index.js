import express from 'express';
import apiRoutes from './routes/rutas_productos.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.get('/', (req, res) => {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end(`
        <body style="background-color: #111111; color: #a35a5aff; padding: 2rem;">
            <h1>API de Gestión de Productos - Bienvenido</h1>
            <p>Para ver la lista de productos disponibles, visita <code>/productos</code>.</p>
            <p>Ejemplo: <a href="/productos" style="color: #4ea1f3;">http://localhost:5000/productos</a></p>
            <p>Para más información, consulta la documentación en el ReadMe:</p>
            <p><a href="https://github.com/johellydilia2004/Tarea2.1JS_DiliaAcosta.git" style="color: #4ea1f3;">
                https://github.com/johellydilia2004/Tarea2.1JS_DiliaAcosta.git
            </a></p>
        </body>
    `);
});



//Rutas de la API
app.use('/productos', apiRoutes);

app.use((req, res) => {
    res.status(404).json(
        {
            error: 404,
            message: `url ${req.url} no encontrada`
        }
    )
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
})