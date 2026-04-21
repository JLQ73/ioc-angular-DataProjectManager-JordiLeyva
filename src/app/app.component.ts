import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { LlistaDataStorageComponent } from './components/llista-data-storage/llista-data-storage.component';
import { DADES } from './mocks/dades-mock';
import { dataStorage } from './models/dataStorage.model';
import { BarraCercaDataStorageComponent } from './components/barra-cerca-data-storage/barra-cerca-data-storage.component';
import { CatalegPageComponent } from './pages/cataleg-page/cataleg-page.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CatalegPageComponent],
  template: `<app-cataleg-page />`,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background-color: #f5f5f5;
    }
  `]
})
export class AppComponent {}

/*
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LlistaDataStorageComponent, BarraCercaDataStorageComponent, RouterOutlet, CommonModule],
  template: `
    <main class="contenidor">
      <header>
        <h1>Data Storage</h1>
        <p>Common Data Project Storage</p>
      </header>

      <app-barra-cerca-data-storage (cercacanviada)="filtrarElements($event)"></app-barra-cerca-data-storage>

      <!-- ESTAT: Carregant -->
      <div *ngIf="carregant" class="estat-carregant" aria-live="polite">
        <div class="spinner"></div>
        <p>Carregant elements...</p>
      </div>

      <!-- ESTAT: Resultats -->
      <div *ngIf="!carregant">
        <div *ngIf="textCercaActual" class="info-resultats" aria-live="polite">
          <p>
            <strong>{{ elementsFiltrats.length }}</strong>
            {{ elementsFiltrats.length === 1 ? 'resultat' : 'resultats' }}
            per <em>"{{ textCercaActual }}"</em>
          </p>
        </div>

        <!-- ESTAT: Sense resultats -->
        <div *ngIf="elementsFiltrats.length === 0 && textCercaActual" class="estat-buit">
          <p>🔍 No s'han trobat elements per <strong>"{{ textCercaActual }}"</strong></p>
          <p class="suggeriment">Prova amb un altre terme de cerca</p>
        </div>

        <!-- ESTAT: Llistat amb elements -->
        <app-llista-data-storage
          *ngIf="elementsFiltrats.length > 0"
          [dataStorages]="elementsFiltrats">
        </app-llista-data-storage>
      </div>
    </main>
  `,
  styles: [`
    .contenidor {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }
    header {
      text-align: center;
      margin-bottom: 40px;
    }
    header h1 {
      margin: 0 0 8px 0;
      color: #1976d2;
    }
    header p {
      margin: 0;
      color: #666;
    }
  `]
})
export class AppComponent {
  elementsComplets: dataStorage[] = [];
  elementsFiltrats: dataStorage[] = [];
  textCercaActual = '';
  carregant = true;

  ngOnInit(): void {
    // Simular càrrega inicial de dades
    setTimeout(() => {
      this.elementsComplets = DADES;
      this.elementsFiltrats = this.elementsComplets;
      this.carregant = false;
    }, 1500);
  }

  filtrarElements(textCerca: string): void {
    this.textCercaActual = textCerca;
    this.carregant = true;

    // Simular temps de cerca
    setTimeout(() => {
      if (!textCerca) {
        this.elementsFiltrats = this.elementsComplets;
      } else {
        const cercaMinuscules = textCerca.toLowerCase();
        this.elementsFiltrats = this.elementsComplets.filter(dataStorage =>
          dataStorage.ds_name.toLowerCase().includes(cercaMinuscules) ||
          dataStorage.ds_description.toLowerCase().includes(cercaMinuscules) ||
          dataStorage.ds_type.toLowerCase().includes(cercaMinuscules) ||
          dataStorage.ds_number.toString().includes(cercaMinuscules)
        );
      }
      this.carregant = false;
    }, 500);
  }
    
}
*/