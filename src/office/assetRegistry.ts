/** Claves lógicas para reemplazar dibujos temporales por sprites autorizados. */
export const assetRegistry = {
  officeAtlas: '/sprites/office-atlas.png',
  characters: {agent:'characters/agent.png',director:'characters/director.png'},
  machinery: {seccionadora:'machinery/seccionadora.png',canteadora:'machinery/canteadora.png',flex:'machinery/flex.png',cnc:'machinery/cnc.png',laser:'machinery/laser.png',mesa:'furniture/mesa.png',embaladora:'machinery/embaladora.png'},
  floors:'tilesets/floors.png', map:'maps/office.json', effects:'effects/status.png', animations:'animations/characters.json',
} as const;
// El atlas de oficina está en uso. Las demás rutas son contratos para recursos futuros y aún no se cargan.
