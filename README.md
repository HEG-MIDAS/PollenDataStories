# Data story : évolution des pollens à Genève

Data story du projet MIDAS, servie sur https://pollen.gexplore.ch. Le site statique se trouve dans `app/website/` ; les scripts Python et les CSV à la racine ont servi à l'analyse et à la préparation des données.

## Développement local

```sh
cd app
docker compose up
```

Le site est alors servi sur http://localhost:8080, directement depuis `app/website/` (les modifications sont visibles sans reconstruire).

## Intégration et déploiement continu

Le workflow `.github/workflows/pollen.yml` construit l'image (`app/Dockerfile` : nginx avec `app/default.conf` et le site copié dedans) sur un runner GitHub dès qu'un commit touche `app/`, ou à la main depuis l'onglet Actions (par exemple pour reconstruire sur une image de base à jour). Il la publie sur `ghcr.io/heg-midas/datastories-pollen` :

- `latest` et `main` suivent la branche `main` ;
- `sha-<commit>` désigne une construction précise ;
- une pull request construit seulement l'image, sans la publier.

Le déploiement reste manuel : la stack `datastories` du serveur de production fait tourner cette image. Après une nouvelle construction, mettre à jour la stack pour qu'elle récupère la nouvelle image (`docker stack deploy --with-registry-auth --resolve-image always ...`).

Les deux autres data stories (MIDAS et VIDAS) sont dans [HEG-MIDAS/data-stories](https://github.com/HEG-MIDAS/data-stories).
