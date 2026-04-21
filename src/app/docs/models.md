# Models i adaptadors

## Interfícies principals

### ElementCataleg (model intern)

Model utilitzat dins l'aplicació Angular:

```typescript
  id: string;           // identificador únic del projecte
  titol: string;        // nom del projecte
  descripcio: string;   // descripció del projecte
  categoria: string;    // tipus de projecte
  preu: number;         // pressupost
  imatgeUrl: string;    // imatge del projecte
  esPopular: boolean;   // projecte destacat
  unitats: number;      // nombre d'unitats disponibles
```

### ElementApiResponse (resposta API)

Format de les dades que retorna l'API:

```typescript
interface ElementApiResponse {
  id: string;
  nom: string;
  descripcio: string;
  categoria: string;
  preu: number;
  imatge: string;
  popular: boolean;      
  stock: number;
}
```

## Adaptadors

### adaptarElementApi()

Transforma un element de l'API al format intern:

- Canvia `popular` → `esPopular`
- Manté la resta de camps

### adaptarElementsApi()

Aplica `adaptarElementApi()` a un array d'elements.

### elementBuit()

Retorna un element amb valors per defecte per inicialitzar formularis.

## Mapeig de camps

| Camp API | Camp intern | Transformació | Tipus |
|----------|-------------|---------------|-------|
| `id` | `id` | Cap | String
| `nom` | `titol` | Cap | String
| `descripcio` | `descripcio` | Cap | String
| `categoria` | `categoria` | Cap | String
| `preu` | `preu` | Cap | number
| `imatge` | `imatge` | Cap |  String
| `popular` | `esPopular` | Renombrat | Boolean
| `stock` | `unitats` | Renombrat | number
