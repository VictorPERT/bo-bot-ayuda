import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Agente, Categoria, Contacto, Conversacion, Incidencia, Mensaje } from './models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly base = '/api';
  conversations(params: Record<string, string> = {}): Observable<Conversacion[]> {
    let query = new HttpParams(); Object.entries(params).forEach(([key, value]) => query = query.set(key, value));
    return this.http.get<Conversacion[]>(`${this.base}/conversaciones`, { params: query });
  }
  messages(id: number): Observable<Mensaje[]> { return this.http.get<Mensaje[]>(`${this.base}/conversaciones/${id}/mensajes`); }
  sendMessage(id: number, cuerpo: string, agenteId?: number): Observable<unknown> { return this.http.post(`${this.base}/conversaciones/${id}/mensajes`, { cuerpo, ...(agenteId ? { agenteId } : {}) }); }
  takeConversation(id: number, agenteId: number): Observable<unknown> { return this.http.post(`${this.base}/conversaciones/${id}/tomar`, { agenteId }); }
  setConversationState(id: number, estado: 'resuelta' | 'cerrada' | 'abierta'): Observable<unknown> { return this.http.patch(`${this.base}/conversaciones/${id}/estado`, { estado }); }
  categories(): Observable<Categoria[]> { return this.http.get<Categoria[]>(`${this.base}/categorias`); }
  createCategory(input: Pick<Categoria, 'nombre' | 'color' | 'descripcion'>): Observable<Categoria> { return this.http.post<Categoria>(`${this.base}/categorias`, input); }
  updateCategory(id: number, input: Partial<Pick<Categoria, 'nombre' | 'color' | 'descripcion' | 'activa'>>): Observable<Categoria> { return this.http.patch<Categoria>(`${this.base}/categorias/${id}`, input); }
  deleteCategory(id: number): Observable<void> { return this.http.delete<void>(`${this.base}/categorias/${id}`); }
  incidents(): Observable<Incidencia[]> { return this.http.get<Incidencia[]>(`${this.base}/incidencias`); }
  contacts(): Observable<Contacto[]> { return this.http.get<Contacto[]>(`${this.base}/contactos`); }
  agents(): Observable<Agente[]> { return this.http.get<Agente[]>(`${this.base}/agentes`); }
  createAgent(input: Pick<Agente, 'nombre' | 'correo' | 'rol'>): Observable<Agente> { return this.http.post<Agente>(`${this.base}/agentes`, input); }
}
