![logo](/assets/banner2.png)

# 🎁 Amigo Secreto

Aplicación web sencilla para gestionar una lista de amigos y realizar un sorteo aleatorio del **Amigo Secreto**.
Permite **agregar, validar, listar y sortear amigos**, asegurando que los nombres sean válidos y que no se repitan.

---

## 📂 Estructura del proyecto

```
.
├── index.html       # Página principal
├── style.css        # Estilos de la aplicación
├── app.js           # Lógica en JavaScript
└── assets/          # Carpeta para imágenes o recursos estáticos
```

---

## 🚀 Funcionalidades principales

* **Agregar amigos** a una lista mediante un formulario.
* **Validar entradas**:

  * El nombre no puede estar vacío, nulo o indefinido.
  * Solo se permiten letras y espacios (`regex /^[a-zA-Z\s]+$/`).
  * No se admiten nombres repetidos.
* **Mostrar lista de amigos** dinámicamente en pantalla.
* **Sortear un amigo secreto** al azar (mínimo 2 amigos en la lista).
* **Reiniciar lista** después de cada sorteo.

---

## 🛠️ Archivos principales

### 1. `index.html`

* Contiene la estructura principal del proyecto.
* Incluye:

  * Un campo de entrada para nombres.
  * Botones para agregar y sortear amigos.
  * Secciones para mostrar la lista de amigos y el resultado del sorteo.

### 2. `style.css`

* Define los estilos visuales del proyecto.
* Da formato a:

  * Encabezados.
  * Formularios.
  * Listado de amigos.
  * Resultado del sorteo.

### 3. `app.js`

Contiene toda la lógica del programa:

* **Funciones principales**:

  * `agregarAmigo()` → Agrega un nuevo amigo validando el nombre.
  * `validarNombre(nombreAmigo)` → Reglas de validación de nombres.
  * `capitalizarPrimeraLetra(cadena)` → Pone en mayúscula la primera letra del nombre.
  * `agregarListaAmigos(nombreAmigo)` → Inserta un amigo si no está repetido.
  * `validaAmigosRepetidos(nombreAmigo)` → Evita duplicados.
  * `actualizarListaAmigos()` → Refresca la lista en el DOM.
  * `sortearAmigo()` → Selecciona aleatoriamente un amigo secreto.
  * `reiniciarLista()` → Limpia la lista después del sorteo.

### 4. `assets/`

* Carpeta destinada a imágenes, íconos u otros recursos que acompañen la aplicación (ej. un logo de “Amigo Secreto”).

---

## ▶️ Cómo usarlo

1. Abrir el archivo **`index.html`** en tu navegador.
2. Escribir un nombre en el campo de entrada y presionar **Agregar amigo**.
3. Repetir hasta tener al menos **dos amigos**.
4. Hacer clic en **Sortear amigo**.
5. Verás en pantalla el amigo secreto sorteado 🎉.
6. La lista se reinicia automáticamente después del sorteo.

---

## 📌 Requisitos

* Un navegador web moderno (Chrome, Firefox, Edge, etc.).
* No requiere instalación adicional ni servidores externos.

---

## ✨ Ejemplo visual (flujo)

1. Digitas nombres de amigos → se muestran en lista.
2. Presionas **Sortear amigo** → se selecciona uno al azar.
3. Se limpia la lista → listo para un nuevo juego.

![logo](/assets/flujo1.png)
![logo](/assets/flujo2.png)

## 📄 Licencia

Este proyecto está bajo la licencia **MIT**. Puedes consultar más detalles en el archivo `LICENSE`.

---
## 📬 Contacto

Para dudas, sugerencias o contribuciones, puedes escribir a:

📧 **[casseli.layza@gmail.com](mailto:casseli.layza@gmail.com)**

🔗 [LinkedIn](https://www.linkedin.com/in/casseli-layza/)
🔗 [GitHub](https://github.com/segLayza)

💡 **Desarrollado como parte de un desafio en algoritmos y estructuras de datos escrito en JavaScript conectado a una interfaz intuitiva con HTML y CSS**

_**💚 ¡Gracias por revisar este proyecto!... Powered by Casse 🌟📚🚀...!!**_

## Derechos Reservados

```markdown
© 2025 Casse. Todos los derechos reservados.
```