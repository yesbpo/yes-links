# YES LINKS - Guía de Integración Universal (Ecosistema YES)

Esta guía define el estándar para integrar **YES LINKS** en cualquier microservicio. Sigue los principios de la **Constitución de Ingeniería YES**: Observabilidad, Contratos Claros y Resiliencia.

## 1. Configuración de Entorno
Define estas variables en tu servicio cliente:
*   `YES_LINKS_BASE_URL`: URL del microservicio (ej. `http://yes-links-api:8001`).
*   `YES_LINKS_TIMEOUT_MS`: Tiempo de espera (recomendado: `2000`).
*   `SERVICE_NAME`: Nombre de tu servicio (para trazabilidad).

---

## 2. Ejemplo de Implementación: Node.js (Express + Axios)

Este "Adapter" asegura que cada llamada a YES LINKS sea observable y propague el contexto de la petición original.

```javascript
// services/yesLinksAdapter.js
const axios = require('axios');
const logger = require('../utils/logger'); // Tu logger estructurado JSON

class YesLinksAdapter {
  constructor() {
    this.client = axios.create({
      baseURL: process.env.YES_LINKS_BASE_URL,
      timeout: parseInt(process.env.YES_LINKS_TIMEOUT_MS || '2000'),
    });
  }

  async createShortLink(targetUrl, campaign, requestId) {
    const startTime = Date.now();
    try {
      const response = await this.client.post('/links', {
        target_url: targetUrl,
        campaign: campaign,
        tags: [process.env.SERVICE_NAME]
      }, {
        headers: { 'x-request-id': requestId }
      });

      this._log(requestId, '/links', 'POST', 201, Date.now() - startTime);
      return response.data;
    } catch (error) {
      const status = error.response?.status || 500;
      this._log(requestId, '/links', 'POST', status, Date.now() - startTime, error.message);
      throw error;
    }
  }

  _log(requestId, route, method, status, duration, error = null) {
    logger.info({
      event: 'yes_links_integration_call',
      service: process.env.SERVICE_NAME,
      request_id: requestId,
      route,
      method,
      status,
      duration_ms: duration,
      error
    });
  }
}

module.exports = new YesLinksAdapter();
```

---

## 3. Ejemplo de Implementación: Python (FastAPI + HTTPX)

Implementación asíncrona recomendada para servicios de alta performance.

```python
# adapters/yes_links.py
import httpx
import time
import logging
from os import environ

logger = logging.getLogger("app.integrations")

class YesLinksAdapter:
    def __init__(self):
        self.base_url = environ.get("YES_LINKS_BASE_URL")
        self.timeout = float(environ.get("YES_LINKS_TIMEOUT_MS", 2000)) / 1000.0
        self.service_name = environ.get("SERVICE_NAME", "unknown-service")

    async def create_link(self, target_url: str, campaign: str, request_id: str):
        start_time = time.perf_counter()
        async with httpx.AsyncClient(base_url=self.base_url, timeout=self.timeout) as client:
            try:
                response = await client.post("/links", json={
                    "target_url": target_url,
                    "campaign": campaign,
                    "tags": [self.service_name]
                }, headers={"x-request-id": request_id})
                
                status = response.status_code
                self._log(request_id, "/links", "POST", status, start_time)
                response.raise_for_status()
                return response.json()
                
            except Exception as e:
                self._log(request_id, "/links", "POST", 500, start_time, str(e))
                raise

    def _log(self, request_id, route, method, status, start_time, error=None):
        duration = (time.perf_counter() - start_time) * 1000
        logger.info({
            "event": "yes_links_integration_call",
            "service": self.service_name,
            "request_id": request_id,
            "route": route,
            "method": method,
            "status": status,
            "duration_ms": round(duration, 2),
            "error": error
        })

yes_links_adapter = YesLinksAdapter()
```

---

## 4. Mejores Prácticas de Integración
1.  **Propagación de `x-request-id`:** Siempre envía el ID de la petición original para permitir el rastreo de errores entre servicios.
2.  **Manejo de Timeouts:** No permitas que una lentitud en YES LINKS bloquee tu aplicación principal. Usa el timeout configurado.
3.  **Circuit Breaker (Opcional):** Si YES LINKS falla repetidamente, tu adaptador debería dejar de llamarlo temporalmente para proteger tu sistema.
4.  **Fallback Seguro:** Si la creación del link falla, tu app debería registrar el error pero permitir que el flujo principal continúe (ej. enviando la URL original larga en su lugar).

---

## 5. Glosario de Endpoints Útiles
*   `POST /links`: Crear un nuevo link.
*   `GET /{short_code}`: Redirección automática (usado por el cliente final).
*   `GET /links/{id}/stats`: Obtener métricas de rendimiento.
*   `GET /health`: Verificar disponibilidad del servicio.
