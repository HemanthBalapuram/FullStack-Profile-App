# Full-Stack Profile Management Application
## Application Preview

<img width="957" height="509" alt="Screenshot 2026-12-13 162353" src="https://github.com/user-attachments/assets/22f014de-3113-4fd2-8d60-e4ff2167654c" />


A decoupled full-stack CRUD web application built with *Angular 18, **Python (Django), and **MySQL* to create, search, update, and delete user profile records in real time.

## System Architecture
* Frontend (profile_web): Single-Page Application (SPA) built with *Angular 18, **TypeScript, and **Angular Material* running on port 4200. Communicates asynchronously with the backend via RESTful HTTP JSON services (HttpClient).
* Backend (profile_service): REST API built with *Python* and *Django* running on port 60006, configured with django-cors-headers for secure cross-origin requests.
* Database: Relational data persistence in *MySQL* (port 3306, managed via phpMyAdmin) storing structured profile records (Profile ID, Name, Email, Address).

## Key Engineering Highlights
* End-to-End CRUD Operations: Implemented full lifecycle management (GET, POST, PUT/PATCH, DELETE) with instant UI state synchronization.
* Real-Time Client-Side Search: Built responsive filtering across profile records without unnecessary database round-trips.
* Multi-Port & CORS Integration: Resolved cross-origin resource sharing and service routing across three independent runtime layers (Angular 4200 ↔️ Django 60006 ↔️ MySQL 3306).

## Tech Stack
* Languages: TypeScript, Python, SQL, HTML5, CSS3
* Frameworks & Libraries: Angular 18, Angular Material, Django, Django REST Framework
* Database & Tools: MySQL, phpMyAdmin, Git, VS Code

## Local Setup Instructions

1. Start MySQL (port 3306): Ensure MySQL is running and create the database profile_master.
2. Run Django Backend (port 60006):
   
   cd profile_service
   pip install django djangorestframework django-cors-headers mysqlclient
   python manage.py migrate
   python manage.py runserver 60006
3. Run Angular Frontend (port 4200):
   cd profile_web
   npm install
   ng serve
4. Open http://localhost:4200/profile/home in your browser.   
