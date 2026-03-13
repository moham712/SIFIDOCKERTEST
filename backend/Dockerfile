FROM python:3.13-alpine

WORKDIR /app

# Alpine package names are different
RUN apk add --no-cache \
    gcc \
    musl-dev \
    postgresql-dev \
    python3-dev \
    build-base

# Install pipenv
RUN pip install pipenv

# Copy Pipfile first
COPY Pipfile Pipfile.lock ./

# Install all packages from Pipfile
RUN pipenv install --system --deploy

# Copy project files
COPY . .

EXPOSE 8000

CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]