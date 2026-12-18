# Chance Mabiala — Portfolio

Personal portfolio for **Chance Mabiala**, Cloud & DevOps Engineer.

🌐 **Live site:** [www.chancemab.com](https://www.chancemab.com)

## About

This site presents my experience, skills, certifications and projects in cloud infrastructure,
identity and access management, and DevOps. It also introduces **ChanceMab Engineering**, my tech
services business (CCTV installation, software installation and reimaging, network configuration).

## Sections

| Section    | Content                                                         |
|------------|-----------------------------------------------------------------|
| About      | Profile summary and active certifications                       |
| Skills     | Cloud, IAM, IaC, Kubernetes, security, systems, networking      |
| Projects   | Hands-on DevOps projects with links to their repositories      |
| Experience | Professional roles and key results                              |
| Business   | ChanceMab Engineering LLC                                       |
| Contact    | Email, GitHub and LinkedIn                                      |

## Tech Stack

- **HTML5, CSS3 and vanilla JavaScript**, with no framework and no build step
- **GitHub Pages** for hosting
- **Custom domain** through IONOS DNS (`CNAME` file)
- Responsive layout with a mobile menu
- Open Graph metadata for link previews

## Project Structure

```
.
├── index.html      # Page content
├── styles.css      # Styling and responsive layout
├── main.js         # Mobile menu, scroll effects, terminal animation
├── favicon.svg     # Browser tab icon
├── og-image.png    # Link preview image (1200x630)
└── CNAME           # Custom domain for GitHub Pages
```

## Run Locally

```bash
git clone https://github.com/mabialachance/chance.git
cd chance
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deployment

Every push to `main` is published automatically by GitHub Pages to
[www.chancemab.com](https://www.chancemab.com).

## Roadmap

- [ ] Image upload for the portfolio, built on AWS (S3, Lambda, API Gateway, Cognito)
- [ ] Business website at [engineering.chancemab.com](https://engineering.chancemab.com)

## Contact

- **Email:** [mabialachance@gmail.com](mailto:mabialachance@gmail.com)
- **LinkedIn:** [linkedin.com/in/chancemab](https://www.linkedin.com/in/chancemab/)
- **GitHub:** [github.com/mabialachance](https://github.com/mabialachance)
