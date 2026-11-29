# Book Recommender Flask App

## Run with Docker

Run these commands from the GitHub repository root (`MLEngineering Projects`):

```powershell
docker build -t book-recommender:local BookRecommenderSystem_MLProject/book_recommender_flask
docker run --rm -p 5000:8080 book-recommender:local
```

Open `http://localhost:5000`. The image contains the Flask app, recommendation
model, templates, styles, and the Books/Ratings data it reads. `Users.csv`,
virtual environments, and local caches are excluded from the Docker build.
The container uses Gunicorn and listens on port 8080; one worker avoids loading
the large ratings data into multiple worker processes.

## Deploying this project to Vercel

Vercel does **not** deploy a custom Docker image. The Dockerfile is for running
the app on a container host. Vercel deploys supported Python apps from source
as Vercel Functions.

To try a source-based Vercel deployment:

1. Push the project changes to the existing GitHub repository
   `omsatyawanpathakgit/MLEngineeringProjects`.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Set **Root Directory** to
   `BookRecommenderSystem_MLProject/book_recommender_flask`.
4. Let Vercel detect the Python/Flask app from `requirements.txt` and `app.py`,
   then deploy. The Flask entry point is the `app` object in `app.py`.

This is a source deployment; Vercel will not build or run the Dockerfile. Vercel
currently recommends serving static assets from `public/` for Flask deployments,
while this app uses Flask's `static/` folder. Check the deployed page's CSS and
static-file routes; a Vercel-specific static-asset adjustment may be needed.
This project also bundles roughly 96 MB of Books/Ratings CSV data plus Python
ML dependencies, so review Vercel's current function bundle and execution
limits before choosing it for production.

If you specifically want to deploy the Docker image, use a container platform
such as Google Cloud Run, Azure Container Apps, Render, or Railway instead of
Vercel.

See Vercel's current [Flask deployment guide](https://vercel.com/docs/frameworks/backend/flask).