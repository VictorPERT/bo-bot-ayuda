export interface Categoria { id: number; nombre: string; color: string | null; descripcion: string | null; activa: boolean }
export interface Conversacion { id: number; contacto?: { nombreCompleto?: string | null; identidades?: { identificadorExterno: string }[] }; estado: string; modoAtencion: string; prioridad: string; ultimoMensajeEn?: string; categorias?: { categoria: Categoria }[]; agenteAsignado?: { nombre: string } | null }
export interface Mensaje { id: string; tipoEmisor: string; cuerpo: string | null; ocurridoEn: string; estadoEnvio: string }
export interface Incidencia { id: number; codigo: string; tipo: string; descripcion?: string | null; estado: string; prioridad: string; riesgoVida: boolean; distrito?: string | null; creadaEn: string }
export interface Contacto { id: number; nombreCompleto?: string | null; identidades?: { identificadorExterno: string; nombreEnCanal?: string | null }[] }
export interface Agente { id: number; nombre: string; correo: string; rol: string; activo: boolean }
