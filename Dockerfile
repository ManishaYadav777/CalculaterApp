# # Use a lightweight web server
# FROM nginx:alpine

# # Remove default nginx static files
# RUN rm -rf /usr/share/nginx/html/*

# # Copy all your project files to the nginx HTML folder
# COPY . /usr/share/nginx/html

# # Expose port 80 for browser access
# EXPOSE 80

# Done — nginx will auto-serve your index.html


FROM nginx:alpine

RUN rm -rf /usr/share/nginx/html/*

COPY . /usr/share/nginx/html

EXPOSE 80
