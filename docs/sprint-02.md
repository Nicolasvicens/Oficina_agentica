# Sprint 02: oficina virtual

## Base y alcance

La rama parte del commit d325d4f del Sprint 01. Su PR #1 permanecía abierto al iniciar este trabajo; el Sprint 02 debe revisarse sobre esa base, sin asumir que está fusionada a main. Las comprobaciones registradas del Sprint 01 incluyeron compilación, lint y tipos, y una revisión visual básica.

## Diseño

- `mapData.ts` contiene sectores, coordenadas, áreas de enfoque, dos personas, puntos de trabajo y equipos con identificador, responsable, estado y tareas simuladas. El organigrama se define en `modules/organization/data.ts`: 17 agentes y dos directores humanos.
- Phaser se carga exclusivamente en el cliente y dibuja pisos, zonas, muebles, máquinas y personajes como objetos separados. El atlas `public/sprites/office-atlas.png` contiene recursos provisionales generados con IA para la oficina, divididos en seis piezas reutilizables; su sustitución se configura en `assetRegistry.ts`. El orden de profundidad utiliza la coordenada vertical. La cámara permite arrastre, rueda, botones y enfoque por sector; la vista admite pantalla completa o una alternativa ampliada cuando el navegador rechaza ese permiso.
- La selección de agente o equipo comunica eventos a la interfaz React. Las flechas permiten mover el agente seleccionado; `navigation.ts` comprueba colisiones con huellas de equipos y puede generar una cuadrícula para navegación futura. No existe búsqueda automática de rutas, colisión con paredes ni simulación de procesos industriales.
- `assetRegistry.ts` reserva claves y rutas para sustituir recursos. El atlas de oficina se carga desde ese registro; las rutas individuales de máquinas, animaciones y mapas son contratos futuros, no recursos cargados todavía.
- Estados, conversaciones, responsables y tareas son ejemplos; no hay conexiones reales ni agentes autónomos.

## Referencias y límites

No se han incorporado fotografías de los equipos ni se ha validado su apariencia. La maquinaria continúa representada con dibujos esquemáticos, no representaciones fieles de modelos comerciales. Los personajes y muebles emplean un atlas pixel art provisional generado con IA. Se necesitan referencias autorizadas y sprites y animaciones específicos antes de considerar terminada la dirección artística. El mapa es provisional y la accesibilidad de selección dentro del lienzo necesita alternativas de teclado y lista.

## Pruebas

La escena se abrió en Chrome; se comprobó el enfoque P01 y la selección independiente de la seccionadora y el agente Mecanizado de placas. `npm run lint`, `npm run typecheck` y `npm run build` finalizaron correctamente después de incorporar navegación. Las dos pruebas de geometría pasaron con `node --test tests/navigation.test.mjs`; Node emitió un aviso de detección automática de módulo. La captura de la vista se realizó durante la revisión, pero no se guardó como archivo.

## Pendiente

Confirmar sprites y fotos de maquinaria, probar todos los controles y resoluciones, implementar trayectorias y colisiones completas, verificar accesibilidad y actualizar el aviso de soporte de ESLint. No avanzar al Sprint 03 sin revisión visual y funcional.
