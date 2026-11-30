import express from 'express';
import cors from 'cors';

import reservasRoutes from '../routes/reservas.routes.js'

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Servidor funcionando');
});

app.use('/api/reservas', reservasRoutes);


const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en puerto ${PORT}`);
});