import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataStorageService} from '../../services/data-storage.service';
import { PreferitsService } from '../../services/preferits.service'; 
import { FormulariCercaComponent } from '../../components/formulari-cerca/formulari-cerca.component';
import { PreferitsPanelComponent } from '../../components/preferits-panel/preferits-panel.component';
import { ElementCataleg } from '../../models/dataStorage.model';
import { Router, RouterLink } from '@angular/router';
import { ScrollingModule } from '@angular/cdk/scrolling';


@Component({
  selector: 'app-cataleg-page',
  standalone: true,
  imports: [CommonModule,  FormulariCercaComponent, PreferitsPanelComponent,RouterLink, ScrollingModule],
  templateUrl: './cataleg-page.component.html',
  styleUrl: './cataleg-page.component.scss'
})
export class CatalegPageComponent implements OnInit {
  constructor(public elementService: DataStorageService, public preferitsService: PreferitsService) {}

  ngOnInit(): void {
    this.elementService.obtenirPopulars();
  }

  reintentar(): void {
    this.elementService.obtenirPopulars();
  }
  togglePreferit(element: ElementCataleg): void {
    if (this.preferitsService.esPreferit(element.id)) {
      this.preferitsService.eliminarPreferit(element.id);
    } else {
      this.preferitsService.afegirPreferit(element.id, element.titol);
    }
  }
}