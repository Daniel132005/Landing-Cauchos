# TIRETRACK — Importación y Telemetría de Cauchos

Plataforma web de geolocalización, telemetría de precios e inventario en tiempo real para venta directa de cauchos desde galpón central y red de talleres aliados en Caracas, Venezuela.

## Características Principales

- **Buscador Dual (`Por Medida Exacta` / `Por mi Vehículo`)**:
  - Selección rápida por `Ancho / Perfil / Rin` con dropdowns `CustomSelect` y filtrado instantáneo.
  - Catálogo de vehículos populares en Venezuela (Chevrolet, Toyota, Ford, Hyundai, Kia, Mitsubishi, Jeep, Honda, Nissan, Renault, Chery, JAC, Changan, Dongfeng, MG) con detección automática de medida OEM.
  - Micro-guía visual interactiva (`¿Dónde leer tu medida?`).
- **Mapa Interactivo con Leaflet + OpenStreetMap**:
  - Pines de precios en tiempo real sincronizados con la lista de resultados.
  - Anillos de radio GPS (`1 km`, `3 km`, `5 km`) y geolocalización real del navegador (`navigator.geolocation` + cálculo de distancia Haversine).
- **Pedidos Directos por WhatsApp (`wa.me`)**:
  - Modal de confirmación con selección de cantidad (`1`, `2` o `4` cauchos), modalidad (`Retiro directo en Galpón` o `Envío e instalación en Punto Aliado`) y envío estructurado con ubicación GPS.
- **Scrollytelling y Configurador de Ahorro**:
  - Animaciones con GSAP `ScrollTrigger` + Lenis Smooth Scroll, camioneta 4×4 técnica sincronizada, métricas animadas y configurador interactivo de rendimiento/ahorro por juego de 2 o 4 cauchos.

## Stack Tecnológico

- **React 19 + TypeScript + Vite**
- **Tailwind CSS v4**
- **Leaflet / React-Leaflet**
- **GSAP (ScrollTrigger) + Lenis + Framer Motion**
- **Lucide React**

## Desarrollo Local

```bash
npm install
npm run dev
```

## Build de Producción

```bash
npm run build
npm run preview
```

## Despliegue en Vercel

El proyecto incluye `vercel.json` preconfigurado para Vite (`dist/`). Solo conecta el repositorio en [vercel.com/new](https://vercel.com/new) y haz clic en **Deploy**.
