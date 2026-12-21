import { initBotId } from 'botid/client/core';

// Protección invisible contra bots (Vercel BotID) para el envío del formulario de /contacto.
// La acción del servidor se envía como POST a la propia página.
initBotId({
  protect: [{ path: '/contacto', method: 'POST' }],
});
