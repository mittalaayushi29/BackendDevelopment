# Dockerized Todo Management Application

## Backend Development – End Semester Examination

[View Project Source on GitHub](https://github.com/mittalaayushi29/BackendDevelopment/tree/main/Lab/END%20EXAM)

A **Todo Management Application** developed using **Node.js and Express.js**, containerized using **Docker** with persistent local storage.

The application demonstrates CRUD operations, RESTful API development, Docker image creation, container execution, port mapping, and data persistence using Docker bind mounts.

---

## Project Overview

The objective of this project is to demonstrate Docker containerization of a Todo application while ensuring that application data remains available even after the Docker container is stopped, removed, and recreated.

The application uses JSON-based file storage, with the data directory mounted from the host machine into the Docker container.

### Key Features

- Create new Todo tasks.
- View all existing tasks.
- Edit task details.
- Mark tasks as completed or incomplete.
- Delete tasks.
- Store application data in a JSON file.
- Access the application through a web browser.
- Preserve data using Docker bind mounts.
- Restore existing data after container recreation.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Backend web application framework |
| JavaScript | Application logic and API implementation |
| HTML5 and CSS3 | User interface |
| JSON | Persistent data storage |
| Docker | Application containerization |
| WSL2 (Ubuntu) | Linux development environment |
| Git and GitHub | Version control and repository hosting |

---

## Project Structure

```text
END EXAM/
│
├── app.js
├── package.json
├── package-lock.json
├── Dockerfile
├── .dockerignore
├── README.md
│
├── docker-data/
│   └── todos.json
│
└── screenshots/                 # Add actual evidence screenshots before submission
    ├── 01-docker-build.png
    ├── 02-running-container.png
    ├── 03-application.png
    ├── 04-persistent-data.png
    ├── 05-container-removed.png
    ├── 06-container-recreated.png
    └── 07-data-restored.png
```

**Note:** The `screenshots/` directory is an intended location for examination evidence; include only screenshots you have actually captured. The `node_modules/` directory is generated locally and should be excluded from version control using `.gitignore`.

---

## Application Features

### 1. Create Tasks

Users can create new tasks by entering a task title and clicking the Add Task button.

### 2. View Tasks

All saved tasks are displayed on the application's homepage.

### 3. Update Tasks

Users can modify existing task titles and update their completion status.

### 4. Delete Tasks

Users can permanently remove tasks from the application.

### 5. Persistent Storage

Task data is stored in a JSON file located at:

```text
/app/data/todos.json
```

Inside the Docker container, this directory is mapped to the host machine's `docker-data/` directory.

This ensures that application data remains available even if the container is deleted and recreated.

---

## REST API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Display Todo application |
| GET | `/api/todos` | Retrieve all tasks |
| POST | `/api/todos` | Create a new task |
| PUT | `/api/todos/:id` | Update an existing task |
| DELETE | `/api/todos/:id` | Delete a task |

---

## Prerequisites

Ensure the following tools are installed:

- Node.js and npm
- Docker Engine
- WSL2 with Ubuntu (for the demonstrated environment)
- Visual Studio Code
- Git

Verify Docker installation:

```bash
docker --version
```

Verify that the Docker Engine is running:

```bash
docker info
```

---

## Local Application Setup

### Step 1: Navigate to the Project Directory

From the root of the BackendDevelopment repository:

```bash
cd "Lab/END EXAM"
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Start the Application

```bash
node app.js
```

The server starts on port `3000`.

Open the application in your browser:

`http://localhost:3000` (available only on the computer running the Node.js server)

Stop the application using `Ctrl + C` before starting the Docker container.

---

## Dockerfile Configuration

The Dockerfile used for this project:

```dockerfile
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY app.js ./

ENV PORT=3000

EXPOSE 3000

CMD ["node", "app.js"]
```

### Dockerfile Explanation

| Instruction | Description |
|---|---|
| `FROM node:22-alpine` | Uses a lightweight Node.js base image |
| `WORKDIR /app` | Sets the working directory inside the container |
| `COPY package*.json ./` | Copies dependency manifests |
| `RUN npm ci --omit=dev` | Installs production dependencies |
| `COPY app.js ./` | Copies application source code |
| `ENV PORT=3000` | Configures the application port |
| `EXPOSE 3000` | Documents the container's application port |
| `CMD ["node", "app.js"]` | Starts the Node.js application |

The application listens on `0.0.0.0` so that it can accept connections through Docker's port mapping.

---

## Building the Docker Image

Run the following command from the project directory:

```bash
docker build -t todo-app:v1 .
```

### Verify Image Creation

```bash
docker images
```

The successfully built image should appear as:

```text
REPOSITORY    TAG
todo-app      v1
```

**Image Name:** `todo-app`

**Image Tag:** `v1`

**Base Image:** `node:22-alpine`

---

## Running the Docker Container

### Step 1: Create a Local Data Directory

```bash
mkdir -p docker-data
```

### Step 2: Start the Container

Run the following command in WSL/Linux:

```bash
docker run -d \
  --name todo-app \
  -p 8080:3000 \
  -v "$(pwd)/docker-data:/app/data" \
  todo-app:v1
```

### Step 3: Verify Container Execution

```bash
docker ps
```

### Step 4: View Container Logs

```bash
docker logs todo-app
```

Expected output:

```text
Server running on port 3000
```

### Step 5: Access the Application

Open:

`http://localhost:8080` (available only on the computer running the Docker container)

The Todo application should be accessible through the browser on the host machine. This is a **local URL**, not a public GitHub Pages deployment.

---

## Docker Port Mapping

The container uses the following port configuration:

| Port | Value |
|---|---|
| Host Port | `8080` |
| Container Port | `3000` |
| Application URL | `http://localhost:8080` |

The Docker option:

```bash
-p 8080:3000
```

maps port `8080` on the host machine to port `3000` inside the container.

---

## Docker Volume Mapping

Persistent storage is implemented using a Docker bind mount.

The volume mapping is:

```bash
-v "$(pwd)/docker-data:/app/data"
```

| Location | Directory |
|---|---|
| Host Machine | `docker-data/` |
| Docker Container | `/app/data/` |
| Database File | `todos.json` |

### How It Works

1. The application writes task data to `/app/data/todos.json`.
2. Docker maps `/app/data` to the host machine's `docker-data` directory.
3. Changes made inside the container are reflected in the local directory.
4. Removing the container does not remove the host directory.
5. Recreating the container with the same volume mapping restores access to the saved data.

### Verify Stored Data

On the host:

```bash
cat docker-data/todos.json
```

Inside the container:

```bash
docker exec todo-app cat /app/data/todos.json
```

Both commands should display the same saved tasks.

---

## Data Persistence Demonstration

The following procedure verifies that application data survives Docker container removal and recreation.

### Step 1: Create Sample Tasks

Open:

http://localhost:8080

Create the following tasks:

- FLAT Assignment
- Backend submission

### Step 2: Verify the Saved Data

```bash
cat docker-data/todos.json
```

Example data:

```json
[
  {
    "id": "3d00399f-be2d-418a-b74a-58d7f0c32ea2",
    "title": "FLAT Assignment",
    "completed": false
  },
  {
    "id": "22718650-d1a8-4d35-a94b-933ae899c790",
    "title": "Backend submission",
    "completed": false
  }
]
```

### Step 3: Stop the Container

```bash
docker stop todo-app
```

### Step 4: Remove the Container

```bash
docker rm todo-app
```

Verify removal:

```bash
docker ps -a
```

### Step 5: Recreate the Container

```bash
docker run -d \
  --name todo-app \
  -p 8080:3000 \
  -v "$(pwd)/docker-data:/app/data" \
  todo-app:v1
```

### Step 6: Verify Data Persistence

```bash
cat docker-data/todos.json
```

Check the container data:

```bash
docker exec todo-app cat /app/data/todos.json
```

Finally, refresh:

`http://localhost:8080` (available only on the computer running the Docker container)

### Result

The previously created tasks remain available after the Docker container is stopped, removed, and recreated.

This demonstrates successful data persistence using Docker bind mounts.

---

## Essential Docker Commands

| Command | Purpose |
|---|---|
| `docker --version` | Display installed Docker version |
| `docker info` | Display Docker Engine information |
| `docker build -t todo-app:v1 .` | Build the application image |
| `docker images` | List Docker images |
| `docker run` | Create and start a container |
| `docker ps` | List running containers |
| `docker ps -a` | List all containers |
| `docker logs todo-app` | Display container logs |
| `docker stop todo-app` | Stop the running container |
| `docker rm todo-app` | Remove the container |
| `docker exec todo-app ls /app/data` | Inspect files inside the container |

---

## Testing and Verification

The application should be tested for the following functionality:

| Test Case | Expected Result |
|---|---|
| Create task | Task is added successfully |
| View tasks | Saved tasks are displayed |
| Edit task | Task title is updated |
| Complete task | Completion status changes |
| Delete task | Task is removed |
| Docker image build | Image builds successfully |
| Container execution | Container starts successfully |
| Port mapping | Application is accessible on port 8080 |
| Volume mapping | Data is saved in the host directory |
| Persistence | Data survives container recreation |

---

## Examination Evidence

Capture and include screenshots demonstrating:

1. Successful Docker image build.
2. Running Docker container using `docker ps`.
3. Application running in the browser.
4. Persistent data stored in `docker-data/`.
5. Container stopped and removed.
6. New container created using the same volume.
7. Previously saved data available after container recreation.

Save the screenshots in the `screenshots/` directory after capturing them. Do not claim they are included until the files exist.

---

## Learning Outcomes

Through this project, the following concepts are demonstrated:

- Node.js and Express.js backend development
- CRUD operations using REST APIs
- JSON-based data storage
- Dockerfile creation and configuration
- Docker image building
- Container lifecycle management
- Host-to-container port mapping
- Docker bind mounts
- Persistent data storage
- Application testing and verification

---

## GitHub Pages and Local Access

This project is a **Node.js/Express backend application**, so GitHub Pages cannot run it. GitHub can display the source code and this README, but the application must be started locally with Node.js or Docker, or deployed to a backend-capable host.

- **Source code:** [END EXAM project folder](https://github.com/mittalaayushi29/BackendDevelopment/tree/main/Lab/END%20EXAM)
- **Local Docker URL:** `http://localhost:8080` (only while the container is running)
- **Local Node.js URL:** `http://localhost:3000` (only while the Node.js server is running)

Do not use a GitHub Pages link to a CSS file, JavaScript file, or Django template as the live application URL.

---

## Conclusion

The Todo Management Application has been successfully containerized using Docker.

The application runs inside a Docker container, exposes its functionality through host port `8080`, and stores its data in a local directory using a bind mount.

The persistence test confirms that saved tasks remain available even after the container is stopped, removed, and recreated.

This project demonstrates Docker containerization, backend application deployment, and persistent storage management.

---

## Author

**Aayushi Mittal**

Backend Development Laboratory

**GitHub:** [@mittalaayushi29](https://github.com/mittalaayushi29)

**Repository:** [BackendDevelopment](https://github.com/mittalaayushi29/BackendDevelopment)

**Project Directory:** `Lab/END EXAM/`