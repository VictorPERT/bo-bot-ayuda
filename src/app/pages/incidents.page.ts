import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../api.service';
import { Incidencia } from '../models';

@Component({standalone:true,imports:[CommonModule],template:`
  <div class="page-head"><div><div class="eyebrow">F1 · REGISTRO DE EMERGENCIAS</div><h1>Incidencias</h1><p class="muted">Seguimiento de reportes relacionados con las conversaciones.</p></div><button class="button secondary" (click)="load()">↻ Actualizar</button></div>
  <div class="error-banner" *ngIf="error">{{error}}</div><div class="panel"><div class="panel-heading"><div><h2>Reportes registrados</h2><p>Ordenados por riesgo de vida y prioridad</p></div><span class="total-chip">{{rows.length}} reportes</span></div><div class="table-wrap"><table><thead><tr><th>CÓDIGO</th><th>INCIDENCIA</th><th>ZONA</th><th>PRIORIDAD</th><th>ESTADO</th><th>FECHA</th></tr></thead><tbody><tr *ngFor="let i of rows"><td><b>{{i.codigo}}</b></td><td><span *ngIf="i.riesgoVida" class="life-chip">Riesgo de vida</span>{{i.tipo}}<small class="table-sub" *ngIf="i.descripcion">{{i.descripcion}}</small></td><td>{{i.distrito || '—'}}</td><td><span class="pill" [class.pill-red]="i.prioridad==='critica'">{{i.prioridad}}</span></td><td>{{i.estado}}</td><td>{{i.creadaEn | date:'short'}}</td></tr></tbody></table></div><div class="empty-state" *ngIf="!rows.length">{{error?'No se pudo cargar incidencias.':'No hay incidencias para mostrar.'}}</div></div>
  <div class="helper-note">Datos personales y detalles completos del caso deben limitarse según el rol del agente. La API de incidencias aún está pendiente en el backend.</div>
`})
export class IncidentsPage implements OnInit {private readonly api=inject(ApiService);rows:Incidencia[]=[];error='';ngOnInit():void{this.load();}load():void{this.api.incidents().subscribe({next:rows=>this.rows=[...rows].sort((a,b)=>Number(b.riesgoVida)-Number(a.riesgoVida)),error:()=>this.error='No se pudo conectar con GET /api/incidencias.'});}}
