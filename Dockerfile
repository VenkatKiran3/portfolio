# Use an official Nginx image as the base
FROM nginx:alpine

# Copy static website files into Nginx's public directory
COPY . /usr/share/nginx/html

# Expose port 80 for HTTP
EXPOSE 80

# Start Nginx server
CMD ["nginx", "-g", "daemon off;"]
