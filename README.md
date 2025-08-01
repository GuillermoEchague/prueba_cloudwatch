# 📘 CloudWatch Logger con Node.js

Este proyecto permite enviar mensajes de log a **AWS CloudWatch Logs** desde una aplicación en **Node.js**, utilizando el **AWS SDK v3**.

---

## 🛠 Requisitos

- Node.js v14 o superior
- Una cuenta de AWS
- Un usuario de IAM con permisos para acceder a CloudWatch Logs

---

## 🔐 Variables de entorno (.env)

Crea un archivo `.env` en la raíz del proyecto con el siguiente contenido:

```env
AWS_ACCESS_KEY_ID=TU_ACCESS_KEY
AWS_SECRET_ACCESS_KEY=TU_SECRET_KEY
AWS_REGION=us-east-1
