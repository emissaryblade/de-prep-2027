# Отчёт за день 1

**Дата:** 01.12.2026

## Цель дня

Подготовить рабочее окружение и репозиторий проекта «Языковой портал».

## Выполнено

1. Создана структура папок проекта (latin, без пробелов).
2. Установлен и проверен стек.
3. Инициализирован Git, сделан первый коммит.
4. Составлен `requirements.md` (13 требований из ТЗ).
5. Настроен локальный сервер: домен `de-prep.local` указывает на `site/`.
6. Оформлен `README.md`.

## Версии программного обеспечения

| Программа        | Версия           |
| ---------------- | ---------------- |
| XAMPP            | 8.2.12           |
| PHP              | 8.2.12           |
| MariaDB          | 10.4.32          |
| Git              | 2.56.1.windows.1 |
| Node.js          | v22.16.0         |
| VS Code          |
| draw.io          |
| GIMP / Photoshop |

## Возникшие проблемы и решения

- Порт 3306 был занят службой MySQL80. Служба остановлена, MariaDB из XAMPP запущена на порту 3307.
- Порт Apache 8080, виртуальный хост настроен на `*:8080`.

## Результат

Окружение готово, репозиторий создан, требования зафиксированы.

## План на день 2

Цель дня. Научиться превращать текст ТЗ в корректную диаграмму прецедентов за 20–25 минут: акторы, граница системы, прецеденты, связи include/extend.
# Отчёт о проделанной работе — День 02 (02.12.2026)

**Тема:** UML: диаграмма прецедентов
**Задание ДЭ:** Задание 1 · **Время дня:** ≈4,5 ч

## 1. Выполнено по плану
Выполнил весь план на сегодня

## 2. Чек-лист дня (8/8)
- [x] Акторы Клиент и Менеджер — вне границы системы
- [x] ≥8 прецедентов, все покрыты таблицей трассировки
- [x] Имена прецедентов: глагол + существительное
- [x] Есть связь include с корректным направлением стрелки
- [x] Нет прецедентов-кнопок («нажать кнопку», «открыть страницу»)
- [x] Экспорт PNG + SVG + исходник .drawio в uml/
- [x] Время построения ≤25 минут зафиксировано
- [x] Коммит сделан, таблица трассировки — в отчёте

## 3. Артефакты (файлы, ссылки, коммиты)
https://viewer.diagrams.net/?tags=%7B%7D&lightbox=1&viewer-ui=modern&highlight=0000ff&edit=_blank&layers=1&nav=1&title=use-case-DE%20(1).drawio&dark=auto#R1ZpRj6MqFIB/jcnum6K29lFtu/twb3KTyc0+M0pbs1Qai9OZ++svKNCD2k7b3Y11s2HkAAd6zscBFMdP9++bghLHXzlu7CBX/vfTvMDbCu9FpsR7Ubh0EPr3SEQ+xc0fZ+k6i0CmsSwTkiJvq9WZJwVQn9a6f/9W4cPub5YTKiT5e9vCW/hBqyP/UBLku61kW2m93lnwUvynxuTpanWRk6NVkTNGeXGwhRkrS5JxS4arip3sahtG7V4PeEt6gpcM0770R5HznZJ6rnsu+E6K7U51HemCPdaVleC4wzk7AVHfkNqcFWP8YvHZ5imhFPhH9eOg9f1tzc+sSMl/Xd3x49hXqPo48g9t3IrVZU5kG6ElOe0KTl4OOJOlJ8GTkO34noqcJx7fSMUL4ZiYFttSyDiTFTas5C9Ko6fzLUVeIPMFpSmjrBKCkpVCnrTDeMO0VsNwUuTEiSPaR54EP4n0s0hRIwmbNG1SV9ZPEmuuWBVWTbq0lYjUVc3l80x3BOubVknzvGi6ENm2KG7SuVZiugtVQ+R+aaZto3qxhhP5q/rNwoTkHXjjumPB7CZsT3j1IfI7APtMw346T41wpmSqHxSovIoAOovVxNwa1bfSJuoo4O7mEg9w3sdSzNSDfKz3NM64RMfA9xd+JfQfdix4wSSEr4xztr9IJ8CX1ZwWJUlNnHI7tPqDaEr3+Q0Ec0APRHMJSIoHA/jvdnvU93pgO31h+9zkx3E6mqDTF+0MD8A8j2x3XwkuSIeVRt4iMRQWRsPDeyY+6puCgmgj9hzk83UKuhd1ViAH+Tkm0SYT8iOv2E8CSmZZRF43SgOQu82/i6CsgftbRDy9hhg4UgVBgq7SoJWYyufVaQHAimxtNy9Qt65+bbxb6V58/QPbIiFZ67SR/BGIF32IuxSjmU2x2ROOQ/FNUe5pKV4BdpaAoBgwYsIg4PocBtcaRk8/uECPB0LiHNBnZoZBtbO8ruxqhv2WwQR0sezVv3NmPAvI5ow2Dsj+pEGOtKtNIJsPYItgvB48KZhgF9sRE0bGtSJOxfR2AN7TcBSMGxCDSXO0BtEk0OugCWEwNqFrfJ1JMQERtgrtzUNHw6cxNFTppzH0WZAMxw1t4dSRfACiT8ldglJvoPm1vapeUpF716q/0O3hy5ul7nUkVsPOm5KR95OzKbMaw+Ow1wuBYc/5yaMhMLotBEozfwGjSXobBFefszpnpbVWjcCrQTgOuFF2/9CbvgfwHXkXOZ8yvuql8so653aRGoT1nneFMBAP7igTOIwY7Ek7pxdAuTr8PAmDI+9Ao0kzCCEKbHA6X0r6WwL3ciAN7QOSiYWpzZFprj+0WJDCTjubCsh1ooPzk/A47vaTKPhI3vvm2QeU1VWmauEBaMs8ll9XHfNVDYDa1ua42hKltH7U3hWhmBdv9nDHMR4azXho+sbzRzOeP33jBaMZL5i+8cIHjYd+2Xjh9I03G814s+kbbz6a8ebTN140mvGiyRuvKLPHrFdftR47kFKYLMfHXXNny7NNKWquCzncZfeSgyyl8g5FgrOf2+bSlz6F5GSDa8qvLN0DN7XE76N1TvQ1rGl4q6lz4WKfag/uUNqXNkWpvrfZFqgG5/ud/wM=

## 4. Самооценка
8 / 10 (самооценка темы)

## 5. Проблемы и как решены
Проблем больших небыло кроме того что вписал не првильно каманду при коммите

## 6. План на завтра
буду выполнять все по заданию

---
Статус дня: в работе · КИМ 09.02.09-1-2027 · ДЭ БУ
