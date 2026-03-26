import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TargetaDataStorageComponent } from '../targeta-data-storage/targeta-data-storage.component';
import { dataStorage } from '../../models/dataStorage.model';

@Component({
  selector: 'app-llista-data-storage',
  standalone: true,
  imports: [CommonModule, TargetaDataStorageComponent],
  template: `
    <section class="llistat" aria-label="Llistat d'elements">
      <div *ngIf="dataStorages.length === 0" class="missatge-buit">
        <p>No hi ha elements disponibles</p>
      </div>

      <div *ngIf="dataStorages.length > 0" class="graella">
        <app-targeta-data-storage *ngFor="let dataStorage of dataStorages; trackBy: trackById" [dataStorage]="dataStorage">
        </app-targeta-data-storage>
      </div>
    </section>
  `,
  styles: [`
    .llistat {
      width: 100%;
    }
    .graella {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 24px;
      padding: 24px 0;
    }
    .missatge-buit {
      text-align: center;
      padding: 60px 20px;
      color: #666;
    }
    .missatge-buit p {
      font-size: 1.1rem;
      margin: 0;
    }

    @media (max-width: 768px) {
      .graella {
        grid-template-columns: 1fr;
        gap: 16px;
      }
    }
  `]
})
export class LlistaDataStorageComponent {
  @Input({ required: true }) dataStorages: dataStorage[] = [];

  trackById(index: number, dataStorage: dataStorage): number {
    return dataStorage.id;
  }
}