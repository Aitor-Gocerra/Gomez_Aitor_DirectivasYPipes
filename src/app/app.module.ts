import { LOCALE_ID, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BodyComponent } from './components/body/body.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { RepetirDirective } from './directives/repetir.directive';
import { RolDirective } from './directives/rol.directive';
import { HighlightDirective } from './directives/highlight.directive';
import { InactividadDirective } from './directives/inactividad.directive';
import { PipesComponent } from './components/pipes/pipes.component';

import { registerLocaleData } from '@angular/common';
import localEs from '@angular/common/locales/es';
import { CapitalizadoPipe } from './pipes/capitalizado.pipe';
import { DomSeguroPipe } from './pipes/dom-seguro.pipe';
import { MostrarPasswordPipe } from './pipes/mostrar-password.pipe';
registerLocaleData(localEs);


@NgModule({
  declarations: [
    AppComponent,
    BodyComponent,
    HeaderComponent,
    FooterComponent,
    RepetirDirective,
    RolDirective,
    HighlightDirective,
    InactividadDirective,
    PipesComponent,
    CapitalizadoPipe,
    DomSeguroPipe,
    MostrarPasswordPipe
  ],
  imports: [
    BrowserModule
  ],
  providers: [
    {
    provide: LOCALE_ID,
    useValue:'es'
  }

  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
