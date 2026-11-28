import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root', standalone: true, imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <aside class="sidebar">
      <a class="brand" routerLink="/"><span class="brand-icon">A</span><span>AYUDA <small>BACKOFFICE</small></span></a>
      <div class="nav-label">ATENCIÓN</div>
      <nav>
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}"><span>▦</span> Resumen</a>
        <a routerLink="/conversaciones" routerLinkActive="active"><span>▤</span> Conversaciones <i>F5</i></a>
        <a routerLink="/incidencias" routerLinkActive="active"><span>⌖</span> Incidencias</a>
      </nav>
      <div class="nav-label management">GESTIÓN</div>
      <nav>
        <a routerLink="/categorias" routerLinkActive="active"><span>◈</span> Categorías</a>
        <a routerLink="/contactos" routerLinkActive="active"><span>♙</span> Contactos</a>
        <a routerLink="/agentes" routerLinkActive="active"><span>♧</span> Agentes</a>
      </nav>
      <div class="sidebar-bottom"><span class="online-dot"></span><span>Bot WhatsApp</span><small>API configurada por proxy</small></div>
    </aside>
    <div class="main-shell"><header class="topbar"><div class="breadcrumb">Operaciones <span>/</span> <strong>Atención ciudadana</strong></div><div class="top-user"><span class="user-badge">V</span><span>Voluntariado</span><span class="chevron">⌄</span></div></header><main><router-outlet /></main></div>
  `
})
export class AppComponent {}
