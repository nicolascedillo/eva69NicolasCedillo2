# Evaluacion Interciclo

Comandos para la ejecución del backend:
```bash
npm install
npm run dev
```

Comandos para la ejecución del frontend:
```bash
npm install
npm run dev
```

Script del esquema de la Base de datos:
```sql
CREATE TABLE IF NOT EXISTS RESERVAS (
    codigo TEXT NOT NULL PRIMARY KEY,
    huesped TEXT NOT NULL,
    alojamiento TEXT NOT NULL,
    noches INTEGER NOT NULL,
    tarifa_noche INTEGER NOT NULL,
    total INTEGER NOT NULL,
    codigo_confirmacion TEXT NOT NULL
);
```

Evidencias:

Lista los usuarios:
![](./assets/listar.png)

Registrar en formulario:
![](./assets/insert.png)

Listar despues del insert:
![](./assets/despues.png)
