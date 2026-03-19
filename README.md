# NestJS Microservices Project

Production-level NestJS microservices project structure with clean architecture.

## Architecture

- **API Gateway**: Entry point for all requests.
- **Auth Service**: Manages authentication and JWT issuance.
- **User Service**: Manages user profiles and accounts.
- **Order Service**: Handles order processing.
- **Notification Service**: Sends emails and notifications (event-driven).

## Project Structure

```bash
apps/
├── api-gateway/
├── auth-service/
├── user-service/
├── order-service/
└── notification-service/

libs/
├── common/ (Decorators, Guards, Filters, etc.)
├── database/ (Prisma service, DB module)
├── auth/ (JWT Guards, Roles Guards)
└── dto/ (Shared Data Transfer Objects)
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run services locally:
   ```bash
   npm run start:dev api-gateway
   npm run start:dev auth-service
   ...
   ```

3. Docker setup:
   ```bash
   docker-compose up -d
   ```

## Microservice Communication

- API Gateway uses `ClientProxy` to communicate with other services.
- Services can communicate via TCP (default), Redis, or Kafka.

## Best Practices

- Each service has its own responsibility.
- No direct database sharing between services.
- Shared libraries (DRY) for common logic and DTOs.
- Dockerized for production deployment.
