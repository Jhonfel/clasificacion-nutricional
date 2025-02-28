# Clasificación Nutricional Infantil

Una aplicación de escritorio multiplataforma para evaluación antropométrica y clasificación nutricional de niños de 2 a 5 años, desarrollada con React y Tauri.

![Estado de la Licencia](https://img.shields.io/badge/licencia-MIT-green)
![Estado del Desarrollo](https://img.shields.io/badge/estado-en%20desarrollo-blue)

## 🧒 Descripción

Clasificación Nutricional Infantil es una herramienta especializada para profesionales de salud que evalúan el estado nutricional de niños entre 2 y 5 años. La aplicación:

- Procesa datos antropométricos básicos (peso, talla y edad)
- Calcula automáticamente el IMC (Índice de Masa Corporal)
- Evalúa los cuatro indicadores antropométricos principales:
  - Peso para la talla (P/T)
  - Talla para la edad (T/E)
  - IMC para la edad (IMC/E)
  - Peso para la edad (P/E)
- Clasifica el estado nutricional basado en puntos de corte de desviaciones estándar
- Genera visualizaciones gráficas para facilitar la interpretación
- Permite seguimiento y comparación con estándares de crecimiento

## ⚡ Características

- **Importación desde Excel**: carga fácilmente datos antropométricos desde hojas de cálculo
- **Cálculos automáticos**: obtención instantánea de clasificaciones nutricionales 
- **Visualización clara**: gráficas de crecimiento con ubicación del niño evaluado
- **Clasificación por desviación estándar**: implementación precisa de los puntos de corte estándar
- **Interfaz intuitiva**: diseñada específicamente para uso clínico
- **Registros múltiples**: evaluación de grupos de niños simultáneamente
- **Trabajo sin conexión**: funcionalidad completa sin necesidad de internet
- **Exportación de resultados**: informes completos en formatos CSV, PDF y Excel

## 🖥️ Capturas de Pantalla

*Próximamente*

## 🚀 Instalación

### Descargar binarios

Descarga los instaladores precompilados desde la sección de [Releases](https://github.com/usuario/clasificacion-nutricional/releases).

### Compilar desde la fuente

Para compilar la aplicación desde el código fuente, necesitarás:

1. [Node.js](https://nodejs.org/) (v16 o superior)
2. [Rust](https://www.rust-lang.org/tools/install)
3. Dependencias de Tauri según tu sistema operativo: [Requisitos del sistema](https://tauri.app/v1/guides/getting-started/prerequisites)

```bash
# Clonar el repositorio
git clone https://github.com/usuario/clasificacion-nutricional.git
cd clasificacion-nutricional

# Instalar dependencias
npm install

# Iniciar en modo desarrollo
npm run tauri dev

# Compilar para producción
npm run tauri build
```

## 🛠️ Tecnologías

- **Frontend**: React, TailwindCSS, Chart.js
- **Backend**: Tauri (Rust)
- **Procesamiento de datos**: SheetJS (Excel), Papaparse
- **Visualización**: Recharts, D3.js
- **Empaquetado**: Vite

## 📖 Uso

1. Inicia la aplicación
2. Selecciona si deseas ingresar datos manualmente o importar desde Excel
3. Para datos individuales:
   - Ingresa el peso (kg), talla (cm) y edad (meses o años)
   - La aplicación calculará automáticamente el IMC
   - Visualiza la clasificación según los cuatro indicadores
4. Para importar desde Excel:
   - Carga el archivo con los datos de los niños
   - Revisa los resultados de la clasificación grupal
5. Visualiza las gráficas de crecimiento con la ubicación del niño según cada indicador
6. Exporta los resultados o genera informes

## 📏 Indicadores Antropométricos

La aplicación evalúa los siguientes indicadores estándar:

1. **Peso para la Talla (P/T)**: Evalúa el peso del niño en relación con su talla
2. **Talla para la Edad (T/E)**: Evalúa el crecimiento lineal
3. **IMC para la Edad (IMC/E)**: Evalúa la relación del peso y la talla según la edad
4. **Peso para la Edad (P/E)**: Evalúa el peso en relación con la edad

Cada indicador es clasificado según puntos de corte basados en desviaciones estándar (DE):
- Desnutrición severa: < -3 DE
- Desnutrición moderada: < -2 DE a -3 DE
- Riesgo de desnutrición: < -1 DE a -2 DE
- Normal: -1 DE a +1 DE
- Riesgo de sobrepeso: > +1 DE a +2 DE
- Sobrepeso: > +2 DE a +3 DE
- Obesidad: > +3 DE

## 📊 Formato de Excel Compatible

La aplicación acepta archivos Excel con las siguientes columnas:
- Nombre del niño
- Edad (meses o años)
- Peso (kg)
- Talla (cm)

Una plantilla de ejemplo está disponible dentro de la aplicación.

## 🔍 Estructura del Proyecto

```
clasificacion-nutricional/
├── src/                       # Código fuente React
│   ├── assets/                # Imágenes y recursos estáticos
│   │   └── standards/         # Datos de referencia estándar de crecimiento
│   ├── components/            # Componentes React reutilizables  
│   │   ├── AnthropometricForm/# Formulario de ingreso de datos
│   │   ├── GrowthCharts/      # Componentes de gráficas de crecimiento
│   │   ├── ExcelUploader/     # Componente para cargar archivos Excel
│   │   └── ...
│   ├── pages/                 # Páginas/vistas principales
│   ├── services/              # Servicios de cálculo y clasificación
│   └── utils/                 # Utilidades y algoritmos antropométricos
├── src-tauri/                 # Código fuente Rust/Tauri
│   ├── src/                   # Código Rust
│   │   └── main.rs            # Punto de entrada Rust
│   ├── Cargo.toml             # Dependencias Rust
│   └── tauri.conf.json        # Configuración de Tauri
├── public/                    # Archivos públicos
└── ...                        # Otros archivos de configuración
```

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor, sigue estos pasos:

1. Haz fork del repositorio
2. Crea una rama para tu funcionalidad (`git checkout -b feature/amazing-feature`)
3. Haz commit de tus cambios (`git commit -m 'Añadir nueva funcionalidad'`)
4. Sube tu rama (`git push origin feature/amazing-feature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está licenciado bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 📞 Contacto

Nombre - [@twitter_handle](https://twitter.com/twitter_handle) - email@example.com

Enlace del proyecto: [https://github.com/Jhonfel/clasificacion-nutricional](https://github.com/Jhonfel/clasificacion-nutricional)