# Task Tracker

A small to-do app built with plain HTML, CSS and JavaScript (no frameworks).

## Features
- Add, complete and delete tasks
- Filter by All / Active / Done
- Live count of tasks left and a "Clear completed" button
- Tasks are saved in the browser (localStorage), so they survive a refresh

## Run it
Open `index.html` in any browser. No install or build step.

## How it works
- `index.html`: page structure
- `style.css`: layout and styling, with colours defined as CSS variables
- `script.js`: keeps tasks in one array (the state), saves it to localStorage, and re-draws the list after every change

## Ideas to extend
- Edit a task's text
- Due dates and sorting
- Replace localStorage with a Node/Express + database backend
