# LESSON-3 — Advanced Redux и асинхронность. Загрузка и комментарии

Ветка: lesson-3

## Запуск

npm ci && npm run dev
npm run build

## Чек-лист

Создание API-модуля через RTK Query

- [V] API корректно описан и экспортирует хук useGetTasksQuery — 1 балл.
- [V] Загрузка задач происходит без ошибок — 1 балл.
- [V] Используется transformResponse для получения массива — 1 балл.

Отображение задач в интерфейсе

- [V] Реализован хук useTasks, в котором данные загружаются через useGetTasksQuery — 1 балл.
- [V] Задачи отображаются в интерфейсе — 1 балл.
- [V] Код структурирован и соответствует FSD — 1 балл.

Локальное удаление задачи

- [V] Использован useEffect для загрузки данных в useState — 1 балл.
- [V] Реализована функция removeTask — 1 балл.
- [V] После удаления задача исчезает из UI — 1 балл.

Общий baseApi + injectEndpoints для tasksApi

- [V] baseApi создан и экспортирован из shared/api/baseApi.ts (или shares/...), tagTypes включает Tasks — 1 балл.
- [V] tasksApi использует injectEndpoints от baseApi; getTasks корректно возвращает Task[] — 1 балл.
- [V] в store подключены baseApi.reducer и baseApi.middleware один раз — 1 балл.

## Не сделано / вопросы
