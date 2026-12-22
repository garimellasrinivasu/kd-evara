FROM httpd:2.4-alpine
COPY out/ /usr/local/apache2/htdocs/
EXPOSE 80
