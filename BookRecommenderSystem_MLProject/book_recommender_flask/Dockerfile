FROM python:3.13-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PORT=8080

WORKDIR /app

COPY requirements.txt ./
RUN python -m pip install --no-cache-dir -r requirements.txt gunicorn

COPY app.py books_recommender_system.pkl ./
COPY data/ ./data/
COPY static/ ./static/
COPY templates/ ./templates/

RUN groupadd --system app \
    && useradd --system --gid app --create-home app

USER app

EXPOSE 8080

CMD ["sh", "-c", "exec gunicorn --bind 0.0.0.0:${PORT:-8080} --workers 1 --threads 4 --timeout 120 app:app"]
