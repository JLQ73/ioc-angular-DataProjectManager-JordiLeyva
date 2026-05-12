# Data Storage Manager

Aplicació Angular per gestionar i explorar elements d'un catàleg de serveis tecnològics.

## Mapa de rutes

| Path | Component | Accés |
|------|-----------|-------|
| / | Redirecció a /cataleg | Públic |
| /cataleg | CatalegPageComponent | Públic |
| /cerca | CercaComponent | Públic |
| /detall/:id | DetallComponent | Públic |
| /preferits | PreferitsComponent | Privat (authGuard) |
| /login | LoginComponent | Públic |
| ** | Redirecció a /cataleg | Públic |

## Instruccions d'execució en local

```bash
git clone [url-repositori]
cd ioc-angular-data-project-manager-jordi-leyva
npm install
ng serve
```
Obrir http://localhost:4200

## Build de producció

```bash
ng build --configuration production
```
Els fitxers generats es troben a la carpeta `dist/`.

## Credencials de prova

| Camp | Valor |
|------|-------|
| Email | admin@test.com |
| Contrasenya | 1234 |