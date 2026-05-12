import { Component, Input,ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { TargetaDataStorageComponent } from '../targeta-data-storage/targeta-data-storage.component';
import { dataStorage } from '../../models/dataStorage.model';

@Component({
  selector: 'app-llista-data-storage',
  standalone: true,
  //ChangeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TargetaDataStorageComponent, ScrollingModule],
  template: `
    <section class="llistat" aria-label="Llistat d'elements">
      <div *ngIf="dataStorages.length === 0" class="missatge-buit">
        <p>No hi ha elements disponibles</p>
      </div>

      <cdk-virtual-scroll-viewport itemSize="360" style="height: 720px; overflow-y: auto;" class="viewport">
        <app-targeta-data-storage
          *cdkVirtualFor="let dataStorage of dataStorages; trackBy: trackById"
          [dataStorage]="dataStorage">
        </app-targeta-data-storage>
      </cdk-virtual-scroll-viewport>
      </section>
  `,
  styles: [`
  .llistat { width: 50%; }
  .viewport {
    width: 100%;
    height: 360px;
   /* overflow-y: auto;  /* ← important! */
  }
  app-targeta-data-storage {
    display: block;
    margin-bottom: 16px;
    height: 362px;     /* ← alçada fixa de cada targeta */
  }
  .missatge-buit {
    text-align: center;
    padding: 60px 20px;
    color: #666;
  }
`]
})
export class LlistaDataStorageComponent {
  @Input({ required: true }) dataStorages: dataStorage[] = [];

  trackById(index: number, dataStorage: dataStorage): number {
    return dataStorage.id;
  }
}