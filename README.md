# Formly

**A simple, flexible form builder for creating, sharing, and managing forms.**

[Live Demo](https://formly-woad-xi.vercel.app/) · [Report an Issue](https://github.com/aneekdas007/Formly/issues)

---

## Overview

Formly is a browser-based form builder that lets users create custom forms, share them through a public link, and collect responses.

It includes a dynamic form editor, multiple question types, support for multi-section forms, and a quiz mode with automatic scoring. Form owners can manage their forms through a separate editing link.

## Features

- **Dynamic Form Builder** — Create and customise forms through an interactive editor.
- **Multiple Question Types** — Multiple choice, checkboxes, dropdowns, short answers, and paragraphs.
- **Multi-Section Forms** — Organise questions into separate sections.
- **Required Questions** — Mark questions that respondents must answer.
- **Quiz Mode** — Assign points, define correct answers, and calculate scores automatically.
- **Form Sharing** — Generate separate links for respondents and form owners.
- **Password-Protected Editing** — Protect form editing access with a password.
- **Response Management** — Store and view submitted responses.
- **Response Controls** — Enable or disable further submissions.

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML | Page structure |
| CSS | Styling and layout |
| JavaScript | Form editor and client-side interactions |
| PHP | Backend API and server-side logic |
| Supabase | Database and persistent storage |

## Project Structure

```text
Formly/
│
├── api.php
├── config.php
├── config.example.php
├── index.php
│
├── create/
│   ├── index.php
│   ├── main.js
│   └── style.css
│
├── view/
│   ├── index.php
│   └── main.js
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- PHP 8.0 or later
- PHP cURL extension enabled
- A Supabase project

### 1. Clone the repository

```bash
git clone https://github.com/aneekdas007/Formly.git
cd Formly
```

### 2. Configure Supabase

Create a Supabase project and configure the database with the following tables:

**`formly_forms`**

Stores form information, including:
- Form ID and unique slug
- Editing token hash
- Password hash
- Form title and form data
- Publishing and response-acceptance settings
- Creation and update timestamps

**`formly_responses`**

Stores submitted responses, including:
- Response ID and associated form ID
- Submitted answers
- Quiz score and maximum score
- Feedback
- Submission timestamp

Enable Row Level Security (RLS) and configure database permissions according to the application's backend access model.

### 3. Configure environment credentials

Create your local `config.php` using `config.example.php` as a reference.

Add your Supabase project URL and **server-side secret key** to the configuration.

> Never expose your Supabase secret key in frontend JavaScript or commit it to GitHub.

### 4. Configure the application URL

Set the application URL in `config.php`:

```php
define('APP_URL', 'http://localhost:8000');
```

For deployment, replace this with your deployed application's URL.

### 5. Run locally

Start the PHP development server:

```bash
php -S localhost:8000
```

Open:

```text
http://localhost:8000
```

## Security

- Supabase credentials are handled by the PHP backend.
- The Supabase secret key must remain private.
- Form editing is protected using password-based access.
- Passwords and editing tokens are stored as hashes.
- Database access is handled through the backend.

Use HTTPS in production and keep all private configuration files out of version control.

## Deployment

**Live Application:** [Formly](https://formly-woad-xi.vercel.app/)

Deployment requires a PHP-compatible hosting environment for the backend. Vercel does not provide a built-in PHP runtime, so the PHP files in this repository will not run unchanged on its standard runtime.

Configure the backend hosting and environment variables before treating the application as production-ready.

## Author

**Aneek Das**

- GitHub: [@aneekdas007](https://github.com/aneekdas007)

---

*Built as a project to explore dynamic web applications, backend development, and database integration.*
