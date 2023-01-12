curl --create-dirs -o $HOME/.postgresql/root.crt -O https://cockroachlabs.cloud/clusters/585b5f93-68d8-4381-a519-a7f3824700ad/cert
gunicorn Micro.wsgi