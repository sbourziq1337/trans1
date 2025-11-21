up:
	docker-compose up -d --build

down:
	docker-compose down -v

restart: down up

logs:
	docker-compose logs -f

logs-backend:
	docker-compose logs -f backend

logs-elasticsearch:
	docker-compose logs -f elasticsearch

logs-logstash:
	docker-compose logs -f logstash

logs-kibana:
	docker-compose logs -f kibana

ps:
	docker ps -a 

clean-all: down
	docker rm -f $$(docker ps -aq) 2>/dev/null || true
	docker rmi -f $$(docker images -q) 2>/dev/null || true
	docker volume rm -f $$(docker volume ls -q) 2>/dev/null || true


status:
	@echo "=== Docker Containers ==="
	@docker-compose ps
	@echo "\n=== Elasticsearch Health ==="
	@curl -k -u elastic:${ELASTIC_PASSWORD} https://localhost:9200/_cluster/health?pretty 2>/dev/null || echo "Elasticsearch not available"
	@echo "\n=== Kibana Status ==="
	@curl -s http://localhost:5601/api/status 2>/dev/null || echo "Kibana not available"

.PHONY: up down restart logs logs-backend logs-elasticsearch logs-logstash logs-kibana ps clean clean-all status
