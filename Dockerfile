FROM httpd:2.4-alpine

# Copy Next.js static export ('out/') into Apache's document root
COPY out/ /usr/local/apache2/htdocs/

EXPOSE 80
