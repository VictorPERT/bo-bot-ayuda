import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../api.service';
import { Contacto } from '../models';

@Component({standalone:true,imports:[CommonModule],template:`
  <div class="page-head"><div><div class="eyebrow">DIRECTORIO</div><h1>Contactos</h1><p class="muted">Personas que han escrito al canal de WhatsApp.</p></div><button class="button secondary" (click)="load()">↻ Actualizar</button></div>
  <div class="error-banner" *ngIf="error">{{error}}</div><div class="panel"><div class="panel-heading"><div><h2>Contactos</h2><p>Datos del canal principal</p></div><span class="total-chip">{{rows.length}} contactos</span></div><div class="table-wrap"><table><thead><tr><th>NOMBRE</th><th>WHATSAPP</th><th>CONVERSACIONES</th></tr></thead><tbody><tr *ngFor="let c of rows"><td><span class="category-name"><span class="contact-avatar small-avatar">{{(c.nombreCompleto||'WA').slice(0,1).toUpperCase()}}</span><b>{{c.nombreCompleto || 'Sin nombre'}}</b></span></td><td>{{c.identidades?.[0]?.identificadorExterno || '—'}}</td><td>—</td></tr></tbody></table></div><div class="empty-state" *ngIf="!rows.length">{{error?'No se pudo cargar contactos.':'No hay contactos.'}}</div></div>
`})
export class ContactsPage implements OnInit {private readonly api=inject(ApiService);rows:Contacto[]=[];error='';ngOnInit():void{this.load();}load():void{this.api.contacts().subscribe({next:rows=>this.rows=rows,error:()=>this.error='No se pudo conectar con GET /api/contactos.'});}}
