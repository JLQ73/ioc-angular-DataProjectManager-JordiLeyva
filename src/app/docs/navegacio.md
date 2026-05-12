# Navegació de l'aplicació

## Mapa de rutes

| Path | Component | Accés |
|------|-----------|-------|
| / | Redirecció | Públic |
| /cataleg | CatalegPageComponent | Públic |
| /cerca | CercaComponent | Públic |
| /detall/:id | DetallComponent | Públic |
| /preferits | PreferitsComponent | Privat |
| /login | LoginComponent | Públic |
| ** | Redirecció a /cataleg | Públic |

## Configuració

### provideRouter
Configurat a `app.config.ts` amb `provideRouter(routes)` que registra
totes les rutes de l'aplicació.

### RouterOutlet
Afegit a `app.component.ts` al template principal. Renderitza el component
corresponent a la ruta activa.

### RouterLink
Utilitzat al `nav.component.html` per navegar entre vistes sense
recarregar la pàgina. Combinat amb `routerLinkActive="active"` per
destacar la ruta activa visualment.

## Guard
La ruta `/preferits` està protegida amb `authGuard`. Si l'usuari no
està autenticat, redirigeix a `/login`. 