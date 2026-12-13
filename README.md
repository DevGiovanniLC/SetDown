# SetDown

## Descripción
SetDown es una aplicación de escritorio multiplataforma para la gestión de temporizadores y tareas, diseñada para ofrecer una experiencia moderna, eficiente y nativa. Permite programar temporizadores y definir acciones automáticas al finalizar, como apagar, hibernar, bloquear pantalla o notificar. Su arquitectura combina un frontend React (Vite) y un backend Rust (Tauri), garantizando velocidad, seguridad y acceso a funcionalidades avanzadas del sistema.

<img width="746" height="364" alt="image" src="https://github.com/user-attachments/assets/1874a60f-1ed8-4e2f-b7ac-5b83170947d0" />

## Funcionalidades principales
- **Gestión de temporizadores:** Crea, inicia, pausa y detiene temporizadores personalizados.
- **Presets rápidos:** Selecciona duraciones predefinidas (3 h, 2 h, 1 h, 45 min, 30 min, 10 min y 5 min).
- **Edición por segmentos:** Edita horas, minutos y segundos por separado; al borrar un segmento con `Backspace` o `Supr` se reinicia a `00`.
- **Acciones al finalizar:** Elige entre apagar, hibernar, bloquear pantalla o recibir notificación al terminar el temporizador.
- **Integración nativa:** Acceso a funciones del sistema operativo (poweroff, hibernate, lockscreen) gracias a Tauri y Rust.
- **Interfaz moderna:** UI oscura con titlebar personalizado y fuente monoespaciada en el temporizador, construida con React, React Aria Components y Tailwind CSS.
- **Persistencia de preferencias:** Guarda la última acción seleccionada y la restaura al abrir la aplicación.
- **Control desde la bandeja:** Acciones rápidas desde el icono de la bandeja del sistema.

## Instalación
### Requisitos
- Node.js 20.19+ o 22.12+ (requerido por Vite 8)
- [pnpm](https://pnpm.io/)
- Rust (toolchain estable) y Cargo
- [Prerrequisitos de Tauri](https://tauri.app/start/prerequisites/) para tu sistema operativo

### Pasos
1. Clona el repositorio:
	```bash
	git clone https://github.com/DevGiovanniLC/SetDown.git
	cd SetDown
	```
2. Instala las dependencias:
	```bash
	pnpm install
	```
3. Arranca la aplicación en modo desarrollo (compila también el backend Rust):
	```bash
	pnpm tauri dev
	```

## Scripts
| Comando | Descripción |
| --- | --- |
| `pnpm tauri dev` | Ejecuta la aplicación de escritorio en modo desarrollo |
| `pnpm tauri build` | Genera el instalador de la aplicación |
| `pnpm build:windows` | Genera el build para Windows (`x86_64-pc-windows-msvc`) |
| `pnpm dev` | Arranca solo el frontend con Vite (puerto 1420) |
| `pnpm build` | Comprueba tipos y compila el frontend |
| `pnpm preview` | Previsualiza el build del frontend |
| `pnpm lint` | Analiza y corrige el código con Biome |
| `pnpm format` | Formatea el código con Biome |

## Stack
- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS 4, React Aria Components, Lucide.
- **Backend:** Rust + Tauri 2.
- **Calidad de código:** Biome 2.5 (linter y formatter).

## Estructura del proyecto
```
SetDown/
├── public/
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── App.css
│   ├── components/   # Timer, TimerSelector, TimerController, ActionGroup, Titlebar
│   └── context/      # TimerContext, FinishActionContext
├── src-tauri/
│   ├── Cargo.toml
│   ├── tauri.conf.json
│   └── src/
│       ├── config/   # Configuración (icono de bandeja)
│       ├── handlers/ # Comandos Tauri expuestos al frontend
│       └── services/ # Lógica de temporizador, acciones y notificaciones
├── biome.json
├── package.json
├── vite.config.ts
└── README.md
```

## Arquitectura
- **Frontend:** React + TypeScript (Vite). El estado del temporizador y la acción final se gestionan mediante contextos de React. La comunicación con el backend se hace vía `@tauri-apps/api` e `invoke`.
- **Backend:** Rust, organizado en `handlers` (comandos Tauri) y `services` (lógica de temporizador, acciones del sistema y notificaciones).

## Contribución
1. Forkea el repo y crea una rama desde `develop`.
2. Sigue las convenciones de código (ejecuta `pnpm lint` y `pnpm format` antes de hacer commit).
3. Usa [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `style:`, `refactor:`, `chore:`...).
4. Envía un Pull Request hacia `develop`.

## Licencia
MIT

## Onboarding y contacto
- Revisa la estructura y los scripts principales.
- Familiarízate con la integración Tauri y el patrón `invoke`.
- Para dudas, abre un issue o contacta al mantenedor.
