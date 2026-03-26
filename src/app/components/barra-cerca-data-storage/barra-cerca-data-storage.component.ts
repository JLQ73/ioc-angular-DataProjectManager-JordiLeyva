import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-barra-cerca-data-storage',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <form class="formulari-cerca" (ngSubmit)="cercar()" #formCerca="ngForm">
      <div class="grup-camp">
        <label for="camp-cerca">Cerca elements:</label>
        <div class="contenidor-input">
          <input type="text" id="camp-cerca" name="cerca" [(ngModel)]="textCerca" #campCerca="ngModel" minlength="3" placeholder="Mínim 3 caràcters..." aria-describedby="ajuda-cerca error-cerca" class="input-cerca" [class.invalid]="campCerca.invalid && campCerca.touched">

          <button type="submit" [disabled]="formCerca.invalid" class="boto-cerca" aria-label="Cercar elements">
            <i class="bi bi-search" aria-hidden="true"></i> Cercar
          </button>

          <button *ngIf="textCerca" type="button" (click)="netejar()" class="boto-netejar" aria-label="Esborrar cerca">
            <i class="bi bi-x-lg" aria-hidden="true"></i>
          </button>
        </div>

        <small id="ajuda-cerca" class="ajuda">
          Escriu almenys 3 caràcters per cercar
        </small>

        <div *ngIf="campCerca.invalid && campCerca.touched" id="error-cerca" class="error" role="alert" aria-live="assertive">
          <span *ngIf="campCerca.errors?.['minlength']">
            Cal un mínim de 3 caràcters
          </span>
        </div>
      </div>
    </form>
  `,
  styles: [`
    .formulari-cerca {
      margin-bottom: 32px;
    }
    .grup-camp {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    label {
      font-weight: 500;
      color: #333;
    }
    .contenidor-input {
      display: flex;
      gap: 8px;
      align-items: stretch;
    }
    .input-cerca {
      flex: 1;
      padding: 12px 16px;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color 0.3s;
    }
    .input-cerca:focus {
      outline: none;
      border-color: #1976d2;
    }
    .input-cerca.invalid {
      border-color: #d32f2f;
    }
    .boto-cerca {
      padding: 12px 24px;
      background: #1976d2;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      cursor: pointer;
      transition: background 0.3s;
    }
    .boto-cerca:hover:not(:disabled) {
      background: #1565c0;
    }
    .boto-cerca:disabled {
      background: #bdbdbd;
      cursor: not-allowed;
    }
    .boto-netejar {
      padding: 12px;
      background: #f5f5f5;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      cursor: pointer;
      transition: background 0.3s;
    }
    .boto-netejar:hover {
      background: #e0e0e0;
    }
    .ajuda {
      color: #666;
      font-size: 0.875rem;
    }
    .error {
      color: #d32f2f;
      font-size: 0.875rem;
      font-weight: 500;
    }

    @media (max-width: 768px) {
      .contenidor-input {
        flex-direction: column;
      }
      .boto-cerca {
        width: 100%;
      }
    }
  `]
})
export class BarraCercaDataStorageComponent {
  @Output() cercacanviada = new EventEmitter<string>();
  textCerca = '';

  cercar() {
    this.cercacanviada.emit(this.textCerca.trim());   
  } 
  netejar() {
    this.textCerca = '';
    this.cercacanviada.emit('');
  }

}
