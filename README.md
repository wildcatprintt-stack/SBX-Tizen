# SBX для Samsung Tizen / SBX for Samsung TV

**SBX — бесплатный каталог фильмов и сериалов для телевизоров Samsung с Tizen.** Управление обычным пультом, просмотр через онлайн-плееры и торренты прямо на телевизоре.

SBX is a free film and series catalogue for Samsung Tizen TVs, made for the remote control.

**[Скачать пакет 1.1.0 / Download the package](https://github.com/wildcatprintt-stack/SBX-Tizen/raw/main/SBX-Tizen-1.1.0.wgt)**

## Скриншоты / Screenshots

![Главная, HBO, Netflix и меню](SBX-Tizen-1-home.jpg)

![Карточка, запуск торрента, список раздач и плеер](SBX-Tizen-2-play.jpg)

![Поддержка](SBX-Tizen-3-support.jpg)

## Что умеет / Features

- Каталог: популярное, новинки, ТОП-100, фильмы, сериалы, мультфильмы, аниме.
- Отдельные разделы студий: Netflix, HBO, Apple TV+, Prime Video, Disney, Nickelodeon, Hulu и другие.
- Карточка с описанием, оценками, актёрами, качеством и похожими фильмами.
- Просмотр в онлайн-плеерах партнёров: Vibix, 9 Peso, CDN VideoHub, VideoSeed, VeoVeo, Kodik. Список зависит от фильма и модели телевизора.
- Торренты играют прямо на телевизоре через собственный движок SBX, без компьютера и флешки. Можно подключить и свой TorrServer.
- В сериалах выбирается нужная серия. Просмотр продолжается с места остановки, есть перемотка, переключение озвучки и следующая серия.
- Поиск, избранное, русский и украинский языки.
- Раздел «Поддержка»: сообщить о проблеме одним нажатием или написать в Telegram.

## Какие телевизоры подходят / Supported TVs

| Год / Year | Tizen | Что должно работать / Expected |
| --- | --- | --- |
| 2017 | 3.0 | Каталог и торренты через движок SBX. Онлайн-плееры на этих моделях не открываются |
| 2018 | 4.0 | Каталог, торренты через движок SBX, Kodik. Vibix с мышью |
| 2019–2021 | 5.0–6.0 | Каталог, торренты через движок SBX, часть онлайн-плееров |
| 2022 | 6.5 | То же и CDN VideoHub |
| 2023 и новее / and newer | 7.0+ | Всё, включая VeoVeo |

**Что проверено.** Версия 1.1.0 проверена на эмуляторах Samsung TV 2017 (Tizen 3.0) и 2018 (Tizen 4.0) и в современном браузере. На обоих эмуляторах пакет ставится, каталог открывается, торрент играет через движок SBX прямо на телевизоре. На эмуляторе 2018 года запускается Kodik. На настоящих телевизорах Samsung и на моделях 2019 года и новее пакет ещё не проверялся, для них таблица составлена по возможностям браузера. Напишите в [Issues](https://github.com/wildcatprintt-stack/SBX-Tizen/issues), как работает на вашей модели.

Плееры Vibix и VideoSeed запускаются только указателем, поэтому на Samsung для них нужна мышь (USB или Bluetooth). В карточке они подписаны.

Version 1.1.0 was checked on the Samsung TV emulators of 2017 (Tizen 3.0) and 2018 (Tizen 4.0) and in a modern browser, not yet on a real Samsung TV. Reports are welcome.

## Как установить / Installation

Магазин приложений Samsung для SBX не нужен. Есть четыре способа, от самого простого.

| | Что понадобится | Торренты через движок SBX |
| --- | --- | --- |
| 1. Media Station X или браузер | только телевизор | нет, через TorrServer |
| 2. С телефона | телефон Android или iPhone | да |
| 3. С компьютера | компьютер Windows, macOS или Linux | да |
| 4. TizenBrew | уже установленный TizenBrew | да |

### Способ 1. Прямо с телевизора через интернет

- **Media Station X.** Установите её из магазина приложений Samsung, откройте **Settings → Start Parameter → Setup**, введите `skino.art` и перезапустите приложение. SBX откроется в нём.
- **Браузер телевизора.** Откройте адрес `skino.art/app/?tv=1` и добавьте его в закладки.

Режим разработчика здесь не нужен. Для торрентов понадобится TorrServer на приставке или компьютере.

### Подготовка телевизора для способов 2 и 3

1. На телевизоре откройте **Apps** и наберите на пульте `12345` (или через кнопку **123**). На новых моделях сначала прокрутите вниз до **App Settings** и наберите код там.
2. Включите **Developer mode**, в поле **Host PC IP** введите IP-адрес телефона или компьютера, с которого будете ставить, и нажмите **OK**.
3. Перезагрузите телевизор: удерживайте кнопку питания, пока не появится логотип, или выключите его из розетки на 30 секунд.

Телевизор и телефон или компьютер должны быть в одной домашней сети.

### Способ 2. С телефона

1. Установите [Apps2Samsung](https://github.com/Apps2Samsung/Apps2Samsung): для Android это файл `-android.apk` из раздела Releases, для iPhone установка идёт через SideStore.
2. Скачайте на телефон [SBX-Tizen-1.1.0.wgt](https://github.com/wildcatprintt-stack/SBX-Tizen/raw/main/SBX-Tizen-1.1.0.wgt).
3. В Apps2Samsung выберите телевизор, нажмите **Install a file…** и укажите скачанный файл.
4. При первой установке программа может попросить войти в учётную запись Samsung: она создаёт подпись для вашего телевизора.
5. Откройте **SBX** на телевизоре.

### Способ 3. С компьютера

Подойдёт любая из двух программ: [Apps2Samsung](https://github.com/Apps2Samsung/Apps2Samsung) или [TizenBrew Installer](https://github.com/reisxd/TizenBrewInstaller). Шаги те же: скачайте [SBX-Tizen-1.1.0.wgt](https://github.com/wildcatprintt-stack/SBX-Tizen/raw/main/SBX-Tizen-1.1.0.wgt), выберите телевизор и укажите файл. Подпись программа поставит сама. На моделях 2023 года и новее нужен вход в учётную запись Samsung.

### Способ 4. TizenBrew

Если на телевизоре уже есть [TizenBrew](https://github.com/reisxd/TizenBrew), откройте его, нажмите на пульте **зелёную кнопку**, выберите **Add GitHub Module** и введите:

```
wildcatprintt-stack/SBX-Tizen
```

Движок SBX запускается вместе с модулем.

### Если не получилось

- **Author certificate not match**: удалите SBX с телевизора и установите заново.
- **Телевизор не виден в программе**: проверьте IP-адрес в **Host PC IP** и перезагрузите телевизор ещё раз.
- С флешки установить `.wgt` нельзя, скачать его браузером телевизора тоже: Samsung этого не разрешает.

Пакет не подписан специально: Samsung требует отдельную подпись для каждого телевизора, её ставит программа установки. Программы из способов 2–4 сделаны другими авторами, мы за них не отвечаем.

Каталог обновляется сам, переустанавливать пакет ради новых разделов не нужно.

## Распространение / Redistribution

Пакет можно свободно использовать и выкладывать на других сайтах и форумах без изменений, со ссылкой на этот репозиторий.

You may use this package and share it unmodified on other sites and forums with a link to this repository.

## Проверка файла / Checksum

SHA-256: `ff303e4beebb1a081b8ca70c3c08a11fe90fcc16135abee573db0f5f6998ed0e`

## Поддержать проект / Donate

SBX бесплатный. Помочь развитию можно на странице [skino.art/app/?donate=1](https://skino.art/app/?donate=1).

## Другие проекты SBX

- [SBX для Android и Android TV](https://github.com/wildcatprintt-stack/SBX)
- [SBX для LG webOS](https://github.com/wildcatprintt-stack/SBX-webOS)
- [SBX Store](https://github.com/wildcatprintt-stack/SBX-Store)
- [SBX Engine](https://github.com/wildcatprintt-stack/SBX-Engine)
