# FPSgrader — сайт

**Живой сайт:** https://vadyabazhenov007-art.github.io/
**Репозиторий:** https://github.com/vadyabazhenov007-art/vadyabazhenov007-art.github.io

Статический лендинг: без сборки, без зависимостей, без бэкенда.

## Почему GitHub Pages, а не Cloudflare или Netlify

Проверено из российской сети:

| Хост | Результат |
|---|---|
| `github.io` | работает, 833 КБ скачались без обрывов |
| `pages.dev` / `workers.dev` | соединение сбрасывается |
| `netlify.app` | ответ обрывается на ~21 КБ, сайт не грузится |
| `surge.sh` | обрыв на ~15 КБ |

Зеркала, которые уже задеплоены, но из РФ не работают:

- Cloudflare Pages: `https://fpsgrader.pages.dev` — проект `fpsgrader` в аккаунте Cloudflare.
- Netlify: `https://fpsgrader.netlify.app` — проект `fpsgrader`, доступ публичный.

**Важно:** правила GitHub Pages не разрешают использовать его как бесплатный хостинг коммерческого сайта.
Это временное решение. Постоянное — свой домен (200–400 ₽/год), направленный на Cloudflare Pages:
сайт там уже готов, а Cloudflare в РФ работает быстро.

## Обновление сайта

Pages собирается из ветки `main` автоматически.

```powershell
cd C:\Users\rira\fpsgrader-site\public
git add -A
git commit -m "Update landing"
git push
```

Через минуту изменения на сайте.

## Что менять при новом релизе

Скачивание вечное: ссылка
`https://github.com/vadyabazhenov007-art/FPSgrader/releases/latest/download/FPSgrader.exe`
всегда отдаёт последний `FPSgrader.exe` (имя файла в релизе не меняется).

1. `index.html` — бейдж «Версия X.Y.Z» в hero.
2. `index.html` — блок «Что нового» (секция `#changelog`).
3. При необходимости — скриншоты (см. ниже).
4. `sitemap.xml` — дата `lastmod`.

Цена и версия встречаются в тексте несколько раз (hero, тарифы, шаги, FAQ, CTA, JSON-LD).
Найти все места:

```powershell
Select-String -Path index.html -Pattern "200 ₽|2\.6\.0"
```

## Локальный просмотр

```powershell
cd C:\Users\rira\fpsgrader-site
python -m http.server 8099 --directory public
```

Открыть http://localhost:8099/

## Как сделаны скриншоты

Сняты с реального приложения `E:\Fpsgrader\release\FPSgrader-2.6.0\FPSgrader.exe`
при окне 1560×980, тёмная и светлая темы, новогоднее оформление выключено.

Инструменты лежат в родительской папке `..\tools` (в репозиторий не входят):

- `shoot.py` — снимок окна через PrintWindow;
- `uia-invoke.ps1` — переход по разделам через UI Automation;
- `prepare_shots.py` — обрезка рамки, маскировка ключа и локального IP, WebP;
- `check_links.py` — проверка локальных ссылок;
- `clean_unused.py` — удаление неиспользуемых скриншотов.

В скриншоте окна лицензии реальный ключ заменён заглушкой, локальный IP скрыт.
Не публикуйте `E:\Fpsgrader\sales\keys.csv` и `secrets\license-private.pem`.

## Чего здесь сознательно нет

- **Оплаты** — продажа вручную в Telegram.
- **Аналитики** — если добавите Метрику, понадобится политика конфиденциальности.
- **Юридических страниц** — оферта нужна, когда появится автоматическая оплата.

## Проверки перед пушем

```powershell
python ..\tools\check_links.py
```
