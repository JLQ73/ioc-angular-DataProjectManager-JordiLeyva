export interface dataStorage{
    id: number;
    ds_name: string;
    ds_number: number;
    ds_description: string;
    ds_type: string;
}

export interface ElementApiResponse {
  id: string;
  nom: string;
  descripcio: string;
  categoria: string;
  preu: number;
  imatge: string;
  popular: boolean;
  stock: number;
}

export interface ElementCataleg {
  id: string;           // identificador únic del projecte
  titol: string;        // nom del projecte
  descripcio: string;   // descripció del projecte
  categoria: string;    // tipus de projecte
  preu: number;         // pressupost
  imatgeUrl: string;    // imatge del projecte
  esPopular: boolean;   // projecte destacat
  unitats: number;      // nombre d'unitats disponibles
}

export interface ElementsCercaResponse {
  elements: ElementApiResponse[];
  total: number;
}

export type EstatServei = 'inicial' | 'carregant' | 'exit' | 'error';

export interface EstatElements {
  estat: EstatServei;
  elements: ElementCataleg[];
  error?: string;
}