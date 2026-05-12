import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { dataStorage } from '../../models/dataStorage.model';


@Component({
  selector: 'app-targeta-data-storage',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule],
  template:`
  <article class="targeta">
    <!--
      <img [src]="dataStorage.imatge || 'assets/placeholder.png'" [alt]="datastorage.titol" class="targeta-imatge">
-->
     <div class="targeta-contingut">
        <h3>{{ dataStorage.ds_name | uppercase}}</h3>
        <p>{{ dataStorage.ds_description }}</p>
        <div class="targeta-info">
          <span *ngIf="dataStorage.ds_type" class="ds_type">
            {{ dataStorage.ds_type }}
          </span>
          <span *ngIf="dataStorage.ds_description" class="ds_description">
            <i class="bi bi-star-fill" aria-hidden="true"></i>
            {{ dataStorage.ds_description }}
          </span>
        </div>
      </div>
    </article>
  `,
  styles: [`
    .targeta {
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      overflow: hidden;
      transition: box-shadow 0.3s;
    }
    .targeta:hover {
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }
    .targeta-imatge {
      width: 100%;
      height: 200px;
      object-fit: cover;
    }
    .targeta-contingut {
      padding: 16px;
    }
    .targeta-contingut h3 {
      margin: 0 0 8px 0;
      font-size: 1.25rem;
    }
    .targeta-contingut p {
      margin: 0 0 12px 0;
      color: #666;
      font-size: 0.9rem;
    }
    .targeta-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.85rem;
    }
    .ds_type {
      background: #e3f2fd;
      padding: 4px 8px;
      border-radius: 4px;
      color: #1976d2;
    }
    .ds_description {
      color: #f57c00;
      font-weight: 500;
    }
  `]
})

export class TargetaDataStorageComponent {
   @Input({ required: true }) dataStorage!: dataStorage;
}

