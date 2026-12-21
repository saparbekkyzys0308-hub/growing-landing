# Growing Landing
 
Учебное портфолио веб-разработчика на HTML, CSS и Vanilla JavaScript.
 
## Запуск
Открыть папку в VS Code и запустить `index.html` через Live Server
(или `python -m http.server 5500`).
 
Тест LocalStorage: `python -m http.server 5501`, затем
`http://localhost:5501/storage-test.html` (отдельный origin).
 
## Возможности (лабораторная №14)
- тема, фильтры, сортировка, избранное и черновик сообщения сохраняются в LocalStorage;
- счётчик загрузок вкладки в SessionStorage;
- автослайдер отзывов (5 с) с паузой при наведении;
- поиск с Debounce 300 мс;
- имитация асинхронной отправки формы: Loading, Success, Error.
 
Сервера нет, данные формы никуда не отправляются.
 
