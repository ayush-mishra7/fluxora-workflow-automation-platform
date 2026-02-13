# Fluxora - Workflow Automation Platform

![Fluxora Banner](https://placehold.co/1200x400/0f172a/ffffff?text=Fluxora+Platform)

Fluxora is an enterprise-grade, event-driven workflow automation platform designed for developers. It allows teams to build, test, and ship complex automation workflows without managing infrastructure. Think of it as "Zapier for Developers" but with the power of low-code and full-code extensibility.

## 🚀 Features

- **Visual Workflow Builder**: Drag-and-drop interface to create complex logic flows with conditions, loops, and parallel execution.
- **Event-Driven Architecture**: Trigger workflows via Webhooks, Schedules (Cron), or internal API events with <200ms latency.
- **Hybrid Execution**: Run low-code nodes alongside custom JavaScript/Python code nodes for maximum flexibility.
- **Real-time Logs**: Watch execution logs stream in real-time to debug workflows instantly.
- **Enterprise Security**: Role-Based Access Control (RBAC), Audit Logs, and SOC 2 Type II compliance ready.
- **Global Edge Network**: Webhook ingress distributed across 35+ regions for lowest possible latency.

## 🏗️ Architecture

Fluxora is built as a distributed microservices system to handle high concurrency and bursty workloads.

```mermaid
graph TD
    User[User / Client] -->|HTTPS| CDN[Cloudflare CDN]
    CDN -->|Load Balancer| API[API Gateway]
    
    subgraph "Frontend Layer"
        UI[React + Vite App]
    end
    
    subgraph "Backend Services"
        API --> Auth[Auth Service]
        API --> Workflow[Workflow Engine]
        API --> Billing[Billing Service]
        
        Workflow -->|Produce| Kafka[Kafka Event Bus]
    end
    
    subgraph "Execution Plane"
        Kafka -->|Consume| Workers[Worker Node Pool]
        Workers -->|Auto-scale| K8s[Kubernetes Cluster]
        Workers -->|Execute| Sandbox[V8 / Python Sandbox]
    end
    
    subgraph "Data Layer"
        Auth --> DB[(PostgreSQL)]
        Workflow --> DB
        Workers -->|Logs| ES[(Elasticsearch / ClickHouse)]
        Workers -->|State| Redis[(Redis Cache)]
    end
```

### Technology Stack

**Frontend:**
- **Framework**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, Lucide Icons
- **State Management**: React Query, Context API
- **Routing**: React Router DOM v6
- **Visualization**: ReactFlow (for workflow builder)

**Backend:**
- **Core**: Java 21, Spring Boot 3.2
- **Database**: PostgreSQL 16 (Primary), Redis 7 (Cache/Queue)
- **Messaging**: Apache Kafka (Event Bus)
- **Search/Logs**: Elasticsearch 8 (Execution Logs)
- **Security**: Spring Security, JWT, OAuth2

**DevOps:**
- **Containerization**: Docker, Docker Compose
- **Orchestration**: Kubernetes (Ready)
- **CI/CD**: GitHub Actions

## 🛠️ Getting Started

### Prerequisites
- Node.js v20+
- Java JDK 21
- Docker & Docker Compose
- Maven 3.9+

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/ayush-mishra7/fluxora-workflow-automation-platform.git
   cd fluxora-workflow-automation-platform
   ```

2. **Start Infrastructure (DB, Redis, Kafka)**
   ```bash
   docker-compose up -d
   ```

3. **Backend Setup**
   ```bash
   cd backend
   mvn spring-boot:run
   ```

4. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

5. **Access the App**
   Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📂 Project Structure

```
fluxora-platform/
├── backend/                 # Spring Boot Microservices
│   ├── src/main/java/       # Source code
│   └── pom.xml              # Maven dependencies
├── frontend/                # React Application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page views (Landing, Dashboard, etc.)
│   │   ├── data/            # Static data (Blog posts, features)
│   │   └── hooks/           # Custom React hooks
│   └── package.json
├── docker-compose.yml       # Local infrastructure
└── README.md                # Project documentation
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

Built with ❤️ by the Fluxora Team.
