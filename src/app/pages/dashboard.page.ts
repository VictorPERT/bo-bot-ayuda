import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { catchError, of } from 'rxjs';
import { ApiService } from '../api.service';
import { Conversacion, Incidencia } from '../models';

@Component({ standalone: true, imports: [CommonModule, RouterLink], template: `
  <div class="page-head"><div><div class="eyebrow">CENTRO DE OPERACIONES</div><h1>Resumen</h1><p class="muted">Estado de atención y actividad reciente.</p></div><span class="date-chip">{{ today | date:'mediumDate' }}</span></div>
  <div class="error-banner" *ngIf="!connected"><b>Backend CRM no disponible todavía.</b> Las rutas de conversaciones e incidencias deben implementarse en el servicio del bot para mostrar información real.</div>
  <section class="metric-grid">
    <a class="metric-card" routerLink="/conversaciones"><div class="metric-top"><span>Sin asignar</span><span class="metric-icon amber">◷</span></div><strong>{{ unassigned.length }}</strong><small>Conversaciones humanas</small></a>
    <a class="metric-card" routerLink="/conversaciones"><div class="metric-top"><span>En atención</span><span class="metric-icon teal">▤</span></div><strong>{{ assigned.length }}</strong><small>En proceso por agentes</small></a>
    <a class="metric-card" routerLink="/incidencias"><div class="metric-top"><span>Riesgo de vida</span><span class="metric-icon red">!</span></div><strong>{{ lifeRisk }}</strong><small>Incidencias abiertas</small></a>
    <a class="metric-card" routerLink="/categorias"><div class="metric-top"><span>Categorías</span><span class="metric-icon blue">◈</span></div><strong>{{ categoriesCount ?? '—' }}</strong><small>Etiquetas operativas</small></a>
  </section>
  <section class="dashboard-grid">
    <article class="panel"><div class="panel-heading"><div><h2>Prioridad de atención</h2><p>Casos activos que requieren seguimiento</p></div><a routerLink="/conversaciones" class="text-link">Ver bandeja →</a></div>
      <div class="priority-row" *ngFor="let c of urgent"><span class="priority-marker" [class.critical]="c.prioridad==='critica'"></span><div class="priority-copy"><b>{{ c.contacto?.nombreCompleto || 'Contacto WhatsApp' }}</b><small>{{ c.categorias?.[0]?.categoria?.nombre || 'Sin categoría' }} · {{ c.ultimoMensajeEn | date:'shortTime' }}</small></div><span class="pill" [class.pill-red]="c.prioridad==='critica'">{{ c.prioridad }}</span></div>
      <div class="empty-inline" *ngIf="!urgent.length">{{ connected ? 'No hay conversaciones para mostrar.' : 'Esperando conexión con API CRM.' }}</div>
    </article>
    <article class="panel quick-panel"><div class="panel-heading"><div><h2>Accesos rápidos</h2><p>Herramientas de operación</p></div></div>
      <a routerLink="/conversaciones" class="quick-link"><span class="quick-icon">▤</span><span><b>Atender conversaciones</b><small>Leer, asignar y responder chats</small></span><em>→</em></a>
      <a routerLink="/categorias" class="quick-link"><span class="quick-icon purple">◈</span><span><b>Administrar categorías</b><small>Crear etiquetas de clasificación</small></span><em>→</em></a>
      <a routerLink="/incidencias" class="quick-link"><span class="quick-icon coral">⌖</span><span><b>Revisar incidencias</b><small>Seguimiento de reportes F1</small></span><em>→</em></a>
    </article>
  </section>
  <div class="safety-note"><span>i</span><p><b>Orden de prioridad:</b> riesgo de vida, puntaje calculado con las incidencias abiertas del contacto, y mensaje más reciente.</p></div>
` })
export class DashboardPage implements OnInit {
  private readonly api = inject(ApiService); today = new Date(); connected = false; unassigned: Conversacion[] = []; assigned: Conversacion[] = []; urgent: Conversacion[] = []; lifeRisk = 0; categoriesCount: number | null = null;
  ngOnInit(): void {
    this.api.conversations({ modo: 'humano', estado: 'abierta,pendiente' }).pipe(catchError(() => of(null))).subscribe((rows) => {
      if (!rows) return; this.connected = true;
      this.unassigned = rows.filter(x => !x.agenteAsignado); this.assigned = rows.filter(x => !!x.agenteAsignado);
      this.urgent = [...rows].sort((a,b) => this.rank(b.prioridad)-this.rank(a.prioridad)).slice(0,5);
    });
    this.api.incidents().pipe(catchError(() => of([] as Incidencia[]))).subscribe(rows => this.lifeRisk = rows.filter(x => x.riesgoVida && !['cerrada','atendida'].includes(x.estado)).length);
    this.api.categories().pipe(catchError(() => of(null))).subscribe(rows => this.categoriesCount = rows?.length ?? null);
  }
  private rank(value: string): number { return ({ critica:4, alta:3, normal:2, baja:1 } as Record<string,number>)[value] || 0; }
}
