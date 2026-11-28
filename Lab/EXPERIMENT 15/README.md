# Experiment 15 – Django To-Do List Application

## Aim

To develop a web-based To-Do List application using Django and SQLite, implementing CRUD operations, URL routing, Django ORM, server-side rendering, and administrative management.

## Technologies Used

- Python
- Django
- SQLite
- HTML5
- CSS3
- Visual Studio Code

## Features

- Add new tasks
- View all tasks
- Mark tasks as completed
- Undo task completion
- Delete tasks
- Store tasks in SQLite
- Manage tasks through Django Admin
- CSRF-protected forms

## Project Structure

```text
EXPERIMENT 15/
├── manage.py
├── requirements.txt
├── .gitignore
├── todo_project/
│   ├── settings.py
│   ├── urls.py
│   ├── asgi.py
│   └── wsgi.py
└── todo/
    ├── models.py
    ├── views.py
    ├── urls.py
    ├── admin.py
    ├── migrations/
    └── templates/
        └── todo/
            ├── task_list.html
            └── add_task.html
```

## How to Run

Create and activate a Python virtual environment, then install dependencies:

```powershell
python -m pip install -r requirements.txt
```

Apply migrations:

```powershell
python manage.py migrate
```

Start the development server:

```powershell
python manage.py runserver
```

Open `http://127.0.0.1:8000/` in your browser.

## Result

A functional Django To-Do List application was developed using Django's Model-View-Template architecture and SQLite database. The application supports task creation, retrieval, completion status updates, deletion, and administrative management.