# Node.js Task Manager — Docker Practice Project

A small Express application with a browser UI and REST API. Tasks are stored in memory, so they reset when the application restarts.

## 1. Run locally

Requirements: Node.js 22+ and npm.

```bash
npm install
npm start
```

Open http://localhost:3000

Health check: http://localhost:3000/api/health

## 2. Build a Docker image

Run these commands from the project directory:

```bash
docker build -t YOUR_DOCKERHUB_USERNAME/node-task-manager:1.0 .
docker images
```

## 3. Run the container

```bash
docker run -d --name node-task-manager -p 3000:3000 YOUR_DOCKERHUB_USERNAME/node-task-manager:1.0
docker ps
```

Open http://localhost:3000

Check logs and health endpoint:

```bash
docker logs node-task-manager
curl http://localhost:3000/api/health
```

## 4. Push the image to Docker Hub

Replace the username with your Docker Hub username:

```bash
docker login
docker push YOUR_DOCKERHUB_USERNAME/node-task-manager:1.0
```

## 5. Run with Docker Compose

```bash
docker compose up -d --build
docker compose ps
docker compose logs -f
docker compose down
```

## 6. Useful API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| GET | `/api/tasks` | List tasks |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update completion |
| DELETE | `/api/tasks/:id` | Delete a task |

Example:

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Deploy app on Kubernetes"}'
```

## 7. Suggested DevOps exercises

1. Build and tag the Docker image.
2. Run it locally and inspect container logs.
3. Push the image to Docker Hub.
4. Pull and run the image on another machine or cloud VM.
5. Write Kubernetes Deployment and NodePort Service manifests.
6. Deploy it to your EKS cluster.
7. Add a CI/CD pipeline using GitHub Actions.

## Notes

- The app listens on `0.0.0.0:3000`, which allows access through Docker port mapping.
- The API health endpoint is suitable for a basic container or Kubernetes health probe.
- This starter project uses in-memory storage. Add a database such as PostgreSQL or MongoDB before using it for persistent or production data.
