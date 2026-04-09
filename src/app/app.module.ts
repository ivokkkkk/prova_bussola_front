import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { ViagemComponent } from './components/viagem/viagem.component';
import { DestinoComponent } from './components/destino/destino.component';

@NgModule({
  declarations: [
    AppComponent,
    ViagemComponent,
    DestinoComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }