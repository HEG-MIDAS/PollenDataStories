# Le site (website/) et la configuration nginx sont copies dans l'image : plus besoin de
# copie du depot sur le serveur. nginx stable (1.30.x) : reconstruire l'image
# (workflow_dispatch) pour suivre ses correctifs.
FROM nginx:1.30
COPY default.conf /etc/nginx/conf.d/default.conf
COPY website/ /usr/share/nginx/html/
