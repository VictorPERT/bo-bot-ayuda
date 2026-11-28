import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../api.service';
import { Categoria } from '../models';

@Component({standalone:true,imports:[CommonModule,FormsModule],template:`
  <div class="page-head"><div><div class="eyebrow">CONFIGURACIÓN DEL CRM</div><h1>Categorías</h1><p class="muted">Clasifica conversaciones para priorizar y distribuir la atención.</p></div><button class="button primary" (click)="showForm=!showForm">＋ Nueva categoría</button></div>
  <div class="error-banner" *ngIf="error">{{error}}</div><div class="success-banner" *ngIf="success">{{success}}</div>
  <section class="panel form-panel" *ngIf="showForm"><div class="panel-heading"><div><h2>{{editing ? 'Editar categoría' : 'Crear categoría'}}</h2><p>El nombre y color aparecen en la bandeja de conversaciones.</p></div><button class="icon-button" (click)="cancel()">×</button></div>
    <form class="category-form" (ngSubmit)="save()"><label>Nombre<input name="name" [(ngModel)]="form.nombre" maxlength="120" required placeholder="Ej. Urgente"></label><label>Descripción<input name="description" [(ngModel)]="form.descripcion" maxlength="500" placeholder="Uso de esta categoría"></label><label class="color-label">Color<input name="color" type="color" [(ngModel)]="form.color" aria-label="Color de categoría"></label><div class="form-actions"><button type="button" class="button secondary" (click)="cancel()">Cancelar</button><button class="button primary" [disabled]="saving">{{saving?'Guardando…':editing?'Guardar cambios':'Crear categoría'}}</button></div></form>
  </section>
  <section class="panel"><div class="panel-heading"><div><h2>Etiquetas disponibles</h2><p>{{categories.length}} categorías</p></div><input class="search" placeholder="Buscar" [(ngModel)]="search"></div>
    <div class="table-wrap"><table><thead><tr><th>CATEGORÍA</th><th>DESCRIPCIÓN</th><th>ESTADO</th><th class="right">ACCIONES</th></tr></thead><tbody><tr *ngFor="let c of filtered"><td><span class="category-name"><i class="swatch" [style.background]="c.color || '#cbd5dc'"></i><b>{{c.nombre}}</b></span></td><td class="muted-cell">{{c.descripcion || '—'}}</td><td><span class="state-chip" [class.inactive]="!c.activa">{{c.activa?'Activa':'Inactiva'}}</span></td><td class="right"><button class="table-action" (click)="edit(c)">Editar</button><button class="table-action" (click)="toggle(c)">{{c.activa?'Desactivar':'Activar'}}</button></td></tr></tbody></table></div>
    <div class="empty-state" *ngIf="!filtered.length">{{error?'No fue posible cargar categorías.':'Aún no hay categorías. Crea una para clasificar conversaciones.'}}</div>
  </section>
  <div class="helper-note"><b>Integración requerida:</b> esta vista usa <code>GET/POST /api/categorias</code> y <code>PATCH /api/categorias/:id</code>. Las tablas ya están en Prisma/SQL, pero el backend actual todavía no expone estas operaciones.</div>
`})
export class CategoriesPage implements OnInit {
  private readonly api=inject(ApiService);categories:Categoria[]=[];showForm=false;editing:number|null=null;saving=false;error='';success='';search='';form={nombre:'',descripcion:'',color:'#438f80'};
  ngOnInit():void{this.load();}
  get filtered():Categoria[]{const q=this.search.toLowerCase();return this.categories.filter(c=>c.nombre.toLowerCase().includes(q)||(c.descripcion||'').toLowerCase().includes(q));}
  load():void{this.error='';this.api.categories().subscribe({next:rows=>this.categories=rows,error:()=>this.error='No se pudo cargar la lista. El backend debe implementar GET /api/categorias.'});}
  edit(c:Categoria):void{this.editing=c.id;this.form={nombre:c.nombre,descripcion:c.descripcion||'',color:c.color||'#438f80'};this.showForm=true;this.success='';}
  cancel():void{this.showForm=false;this.editing=null;this.form={nombre:'',descripcion:'',color:'#438f80'};}
  save():void{const body={nombre:this.form.nombre.trim(),descripcion:this.form.descripcion.trim()||null,color:this.form.color};if(!body.nombre)return;this.saving=true;const req=this.editing?this.api.updateCategory(this.editing,body):this.api.createCategory(body);req.subscribe({next:()=>{this.saving=false;this.success=this.editing?'Categoría actualizada.':'Categoría creada.';this.cancel();this.load();},error:()=>{this.saving=false;this.error='No se guardó. Revisa que estén implementados POST/PATCH /api/categorias en el backend.';}});}
  toggle(c:Categoria):void{this.api.updateCategory(c.id,{activa:!c.activa}).subscribe({next:()=>{this.success=`Categoría ${c.activa?'desactivada':'activada'}.`;this.load();},error:()=>this.error='No se pudo cambiar el estado de la categoría.'});}
}
