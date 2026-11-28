import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../api.service';
import { Agente } from '../models';

@Component({standalone:true,imports:[CommonModule,FormsModule],template:`
  <div class="page-head"><div><div class="eyebrow">EQUIPO DE ATENCIÓN</div><h1>Agentes</h1><p class="muted">Perfiles que pueden tomar conversaciones y responder.</p></div><button class="button primary" (click)="showForm=!showForm">＋ Nuevo agente</button></div>
  <div class="error-banner" *ngIf="error">{{error}}</div><div class="success-banner" *ngIf="success">{{success}}</div>
  <section class="panel form-panel" *ngIf="showForm"><div class="panel-heading"><div><h2>Agregar persona al equipo</h2><p>Perfil operativo del MVP, sin inicio de sesión.</p></div><button class="icon-button" (click)="cancel()">×</button></div>
    <form class="agent-form" (ngSubmit)="create()"><label>Nombre<input name="name" [(ngModel)]="form.nombre" maxlength="160" required placeholder="Nombre del voluntario"></label><label>Correo<input name="email" type="email" [(ngModel)]="form.correo" maxlength="254" required placeholder="persona@equipo.org"></label><label>Rol<select name="role" [(ngModel)]="form.rol"><option value="agente">Agente</option><option value="supervisor">Supervisor</option><option value="administrador">Administrador</option></select></label><div class="form-actions"><button type="button" class="button secondary" (click)="cancel()">Cancelar</button><button class="button primary" [disabled]="saving">{{saving?'Guardando…':'Crear perfil'}}</button></div></form>
  </section>
  <div class="helper-note">Los perfiles se usan para asignar y registrar quién respondió. En este MVP no hay login; se genera una credencial aleatoria no compartida que deberá restablecerse si se agrega autenticación más adelante.</div>
  <div class="panel agent-panel"><div class="panel-heading"><div><h2>Equipo</h2><p>Perfiles operativos</p></div><span class="total-chip">{{rows.length}} agentes</span></div><div class="table-wrap"><table><thead><tr><th>NOMBRE</th><th>CORREO</th><th>ROL</th><th>ESTADO</th></tr></thead><tbody><tr *ngFor="let a of rows"><td><b>{{a.nombre}}</b></td><td>{{a.correo}}</td><td><span class="role-chip">{{a.rol}}</span></td><td><span class="state-chip" [class.inactive]="!a.activo">{{a.activo?'Activo':'Inactivo'}}</span></td></tr></tbody></table></div><div class="empty-state" *ngIf="!rows.length">{{error?'No se pudo cargar el equipo.':'Todavía no hay agentes. Agrega el primer perfil para poder tomar y responder chats.'}}</div></div>
`})
export class AgentsPage implements OnInit {
  private readonly api=inject(ApiService);rows:Agente[]=[];error='';success='';showForm=false;saving=false;form={nombre:'',correo:'',rol:'agente'};
  ngOnInit():void{this.load();}
  load():void{this.api.agents().subscribe({next:rows=>this.rows=rows,error:()=>this.error='No se pudo conectar con GET /api/agentes.'});}
  create():void{const nombre=this.form.nombre.trim(),correo=this.form.correo.trim();if(!nombre||!correo)return;this.saving=true;this.error='';this.api.createAgent({nombre,correo,rol:this.form.rol}).subscribe({next:agente=>{this.saving=false;this.success=`Perfil de ${agente.nombre} creado.`;this.cancel();this.load();},error:()=>{this.saving=false;this.error='No se pudo crear el perfil. Confirma que el backend actualizado esté desplegado.';}});}
  cancel():void{this.showForm=false;this.form={nombre:'',correo:'',rol:'agente'};}
}
