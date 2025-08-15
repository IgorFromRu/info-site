Узнайте свой Chat ID
    Напишите любому боту (например, @userinfobot)
    Он вам ответит с вашим Chat ID

Установить Secrets в Actions GitHub 
SSH_HOST
SSH_PRIVATE_KEY
SSH_USER

Инструкция по настройке сервера
1. Настройка домена и DNS

   Зарегистрируйте домен ремонт-техники-18.рф (Punycode: xn----18-u4dbvarqlcjz8ab6c.xn--p1ai)

   Настройте DNS записи в панели управления доменом:
   text

   A-запись: @ → 23.140.40.58
   A-запись: * → 23.140.40.58

2. Установка необходимого ПО
   bash

sudo apt update
sudo apt install -y nginx certbot python3-certbot-nginx openjdk-17-jdk

3. Настройка Spring Boot приложения

   Соберите JAR-файл: mvn clean package

   Создайте systemd сервис (/etc/systemd/system/site-info.service):
   ini

[Unit]
Description=Site Info Spring Boot App
After=syslog.target

[Service]
User=root
ExecStart=/usr/bin/java -jar /path/to/site-info.jar
Restart=always

[Install]
WantedBy=multi-user.target

Запустите сервис:
bash

    sudo systemctl daemon-reload
    sudo systemctl enable site-info
    sudo systemctl start site-info

4. Настройка Nginx

   Создайте конфиг (/etc/nginx/sites-available/site-info):
   nginx

server {
listen 80;
server_name xn----18-u4dbvarqlcjz8ab6c.xn--p1ai;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}

Активируйте конфиг:
bash

    sudo ln -s /etc/nginx/sites-available/site-info /etc/nginx/sites-enabled/
    sudo nginx -t
    sudo systemctl reload nginx

5. Получение SSL-сертификата
   bash

sudo certbot --nginx -d xn----18-u4dbvarqlcjz8ab6c.xn--p1ai

Примечание: Используйте только Punycode-версию домена!
6. Автоматическое продление сертификатов

Проверьте, что автоматическое продление работает:
bash

sudo certbot renew --dry-run

7. Финальная проверка

   Убедитесь, что приложение доступно:
   bash

   curl -I http://localhost:8080

   Проверьте доступность сайта:

        HTTP: http://xn----18-u4dbvarqlcjz8ab6c.xn--p1ai

        HTTPS: https://xn----18-u4dbvarqlcjz8ab6c.xn--p1ai

8. Логи и мониторинг

Основные логи:
bash

# Логи Nginx
tail -f /var/log/nginx/error.log
tail -f /var/log/nginx/access.log

# Логи приложения
journalctl -u site-info -f

Важные замечания

    Всегда используйте Punycode (xn----18-u4dbvarqlcjz8ab6c.xn--p1ai) при работе с Certbot

    Для обновления сертификата с новыми доменами используйте:
    bash

sudo certbot --nginx -d xn----18-u4dbvarqlcjz8ab6c.xn--p1ai -d xn--18-u4dbvarqlcjz8ab6c.xn--p1ai

Убедитесь, что все DNS-записи существуют перед запросом сертификата