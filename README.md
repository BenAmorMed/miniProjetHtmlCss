# Asili ERP System

A pure HTML and CSS educational management system with separate dashboards for students and teachers.

## Features

- **Student Portal** (Ahmed Ben Foulen)
  - Dashboard with statistics
  - Course management
  - Weekly schedule
  - News and announcements
  - Library loans
  - Profile information

- **Teacher Portal** (Taher Ben Foulen)
  - Dashboard with course/TD/TP statistics
  - Subject management
  - Student groups
  - Weekly schedule
  - News and announcements
  - Student lists per group
  - Profile information

## Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Styling with responsive design
- **Pure Frontend** - No JavaScript dependencies

## Getting Started

1. Open `login-new.html` in your web browser
2. Select your role:
   - **Student** - Ahmed Ben Foulen
   - **Teacher** - Taher Ben Foulen

### Running with Local Server (Optional)

For better file serving:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server
```

Then access: `http://localhost:8000/login-new.html`

## File Structure

```
├── login-new.html              # Login/Role selection page
├── index.html                  # Student dashboard
├── student-courses.html        # Student courses
├── student-schedule.html       # Student schedule
├── student-actualites.html     # Student news
├── student-loans.html          # Library loans
├── student-profil.html         # Student profile
├── teacher-dashboard.html      # Teacher dashboard
├── teacher-actualites.html     # Teacher news
├── teacher-emploi.html         # Teacher schedule
├── teacher-matieres.html       # Teacher subjects
├── teacher-groupes.html        # Teacher groups
├── teacher-profil.html         # Teacher profile
├── teacher-students-A.html     # Group A students
├── teacher-students-B.html     # Group B students
├── teacher-students-C.html     # Group C students
├── teacher-students-D.html     # Group D students
├── teacher-students-E.html     # Group E students
├── styles.css                  # Student portal styles
├── teacher-styles.css          # Teacher portal styles
└── login-styles.css            # Login page styles
```

## Author

Created for educational management purposes.

## License

MIT
