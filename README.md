# 💻 BTG Funds - Frontend Deployment Guide

Aplicación **Angular 19** desplegada en **Amazon S3 (hosting estático)** y conectada al backend .NET 8 hospedado en **AWS EC2**.

---

## ⚙️ 1. Estructura del Proyecto

```
btg-funds-web/
├── src/
│   ├── app/
│   │   ├── core/                # Servicios y modelos base
│   │   ├── pages/               # Componentes funcionales (Funds, MyFunds, Transactions)
│   │   └── layout/              # Dashboard principal
│   ├── environments/
│   │   ├── environment.ts
│   │   └── environment.prod.ts
│   └── assets/
├── angular.json
├── package.json
└── README.md
```

---

## 🌐 2. Configuración de entorno

Edita `src/environments/environment.prod.ts` con la URL pública del backend:

```typescript
export const environment = {
  production: true,
  apiUrl: 'http://18.118.104.177:5016'
};
```

Esto permitirá que el frontend se comunique correctamente con la API desplegada en EC2.

---

## 🏗️ 3. Compilación del proyecto

Ejecuta el siguiente comando para generar la versión productiva:

```bash
ng build --configuration production
```

Esto generará la carpeta:
```
dist/btg-funds-web/browser/
```

---

## ☁️ 4. Despliegue en Amazon S3

### 🔹 Paso 1: Crear bucket S3
1. Ve a [Amazon S3](https://s3.console.aws.amazon.com/s3/).
2. Clic en **Create bucket**.
3. Asigna un nombre único, por ejemplo:
   ```
   btg-funds-frontend-jposada
   ```
4. Región: **us-east-2 (Ohio)**.
5. Desmarca **Block all public access** y acepta las advertencias.
6. Clic en **Create bucket**.

---

### 🔹 Paso 2: Subir archivos compilados

Sube el contenido de `dist/btg-funds-web/browser/`:

```bash
aws s3 sync dist/btg-funds-web/browser s3://btg-funds-frontend-jposada --delete
```

---

### 🔹 Paso 3: Configurar hosting estático

1. Dentro del bucket, abre **Properties → Static website hosting**.  
2. Activa la opción **Enable**.
3. En **Index document**, escribe:
   ```
   index.html
   ```
4. Guarda los cambios.

---

### 🔹 Paso 4: Política pública del bucket

Abre la pestaña **Permissions → Bucket Policy** y pega lo siguiente (reemplazando el nombre del bucket):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": ["s3:GetObject"],
      "Resource": ["arn:aws:s3:::btg-funds-frontend-jposada/*"]
    }
  ]
}
```

Guarda los cambios.

---

### 🔹 Paso 5: Verificar URL pública

Tu sitio estará disponible en:
```
http://btg-funds-frontend-jposada.s3-website.us-east-2.amazonaws.com
```

Por defecto, la aplicación redirige a la ruta `/funds`:
```
http://btg-funds-frontend-jposada.s3-website.us-east-2.amazonaws.com/funds
```

---

## 🔄 5. Conexión Frontend ↔ Backend

Si deseas modificar el endpoint del backend:
1. Actualiza `environment.prod.ts`
2. Reconstruye y vuelve a subir a S3:

```bash
ng build --configuration production
aws s3 sync dist/btg-funds-web/browser s3://btg-funds-frontend-jposada --delete
```

---

## 🧩 6. Componentes principales

| Componente | Descripción |
|-------------|-------------|
| **FundsList** | Lista de fondos disponibles y suscripción. |
| **FundDetail** | Fondos actualmente suscritos por el usuario. |
| **Transactions** | Historial de transacciones del usuario. |
| **DashboardComponent** | Layout principal con menú lateral. |

---

## 🔐 7. CORS en el backend

Asegúrate de permitir el origen del frontend en tu API (`Program.cs`):

```csharp
policy.WithOrigins("http://btg-funds-frontend-jposada.s3-website.us-east-2.amazonaws.com")
      .AllowAnyHeader()
      .AllowAnyMethod();
```

---

## ✅ 8. Verificación final

🌍 **Frontend:**  
`http://btg-funds-frontend-jposada.s3-website.us-east-2.amazonaws.com/funds`

⚙️ **Backend (Swagger):**  
`http://18.118.104.177:5016/swagger/index.html`

🗄️ **MongoDB Atlas:**  
Base de datos `BTGFundsDB` con colecciones `Funds` y `UserAccounts`.

---

## 🏁 Conclusión

✅ Proyecto **Angular 19** completamente desplegado y conectado con backend .NET 8.  
🌐 Hosting estático en **S3**.  
⚡ Integración directa con **MongoDB Atlas**.  
🔐 Configuración CORS validada.

---

© 2025 BTG Funds - Frontend Cloud Deployment
