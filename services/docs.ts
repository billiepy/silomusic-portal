import apiClient from "@/lib/apiClient";
import { BaseResponse } from "@/types/auth";

export interface CodeExample {
  language: string;
  code: string;
}

export interface DocChapter {
  id: string;
  title: string;
  content: string;
  examples?: Record<string, string>;
  responseExample?: string;
}

const mockDocChapters: DocChapter[] = [
  {
    id: "introduction",
    title: "Introduction",
    content: `Welcome to the **SiloMusic API Reference**.

SiloMusic provides a high-performance REST API designed to search, query metadata, stream tracks, and manage playlists. Our developer endpoints are globally distributed via Cloudflare edge servers to deliver responses in under 50ms.

### Base URL
All API requests must be directed to:
\`\`\`http
https://api.silomusic.com/v2
\`\`\``,
  },
  {
    id: "authentication",
    title: "Authentication",
    content: `The SiloMusic API authenticates request tokens using a secret key injected into request headers.

### Getting an API Key
Generate keys directly inside the [API Keys Manager](/dashboard).

### Authorization Header
Append your secret token inside the \`Authorization\` header as a Bearer credentials:
\`\`\`http
Authorization: Bearer silo_live_58c281df779430ad88ee11a5bc
\`\`\``,
  },
  {
    id: "rate-limits",
    title: "Rate Limits",
    content: `To guarantee application uptime, SiloMusic implements rate limiting filters based on account quotas.

* **Free / Sandbox**: 60 requests per hour
* **Production**: Up to 10,000 requests per hour

### Response Rate Headers
Standard responses include headers conveying quota usage:
\`\`\`http
X-RateLimit-Limit: 10000
X-RateLimit-Remaining: 9942
X-RateLimit-Reset: 1720584000
\`\`\``,
  },
  {
    id: "error-codes",
    title: "Error Codes",
    content: `The SiloMusic API uses standard HTTP response codes to indicate request success or failures.

| Code | Description |
| ---- | ----------- |
| \`200\` | Success. |
| \`400\` | Bad Request. Missing parameters or invalid queries. |
| \`401\` | Unauthorized. Invalid or expired token. |
| \`403\` | Forbidden. Key lacks required permissions. |
| \`404\` | Not Found. Track or resource does not exist. |
| \`429\` | Too Many Requests. Quota rate limit exceeded. |
| \`500\` | Internal Server Error. Something went wrong. |`,
  },
  {
    id: "search",
    title: "Search Catalog",
    content: `Query tracks, albums, or artists across the SiloMusic library.

### Endpoint
\`\`\`http
GET /v2/tracks/search
\`\`\``,
    examples: {
      curl: `curl -X GET "https://api.silomusic.com/v2/tracks/search?q=acoustic-ambient" \\
  -H "Authorization: Bearer silo_live_58c281df779430ad88ee11a5bc"`,
      python: `import requests

url = "https://api.silomusic.com/v2/tracks/search"
headers = {"Authorization": "Bearer silo_live_58c281df779430ad88ee11a5bc"}
params = {"q": "acoustic-ambient"}

response = requests.get(url, headers=headers, params=params)
print(response.json())`,
      node: `const axios = require('axios');

axios.get('https://api.silomusic.com/v2/tracks/search', {
  headers: { 'Authorization': 'Bearer silo_live_58c281df779430ad88ee11a5bc' },
  params: { q: 'acoustic-ambient' }
})
.then(response => console.log(response.data))
.catch(error => console.error(error));`,
      go: `package main

import (
\t"fmt"
\t"net/http"
\t"io"
)

func main() {
\tclient := &http.Client{}
\treq, _ := http.NewRequest("GET", "https://api.silomusic.com/v2/tracks/search?q=acoustic-ambient", nil)
\treq.Header.Set("Authorization", "Bearer silo_live_58c281df779430ad88ee11a5bc")
\tresp, _ := client.Do(req)
\tdefer resp.Body.Close()
\tbody, _ := io.ReadAll(resp.Body)
\tfmt.Println(string(body))
}`,
      java: `import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.net.URI;

public class Main {
    public static void main(String[] args) throws Exception {
        HttpClient client = HttpClient.newHttpClient();
        HttpRequest request = HttpRequest.newBuilder()
            .uri(URI.create("https://api.silomusic.com/v2/tracks/search?q=acoustic-ambient"))
            .header("Authorization", "Bearer silo_live_58c281df779430ad88ee11a5bc")
            .GET()
            .build();
        HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
        System.out.println(response.body());
    }
}`,
    },
    responseExample: `{
  "status": "success",
  "data": {
    "results": [
      {
        "id": "trk_9a8B7c",
        "title": "Acoustic Ambient Waves",
        "artist": "Nova Resonance",
        "album": "Solitude Session",
        "duration_seconds": 184
      }
    ],
    "limit": 10,
    "offset": 0
  }
}`,
  },
  {
    id: "download",
    title: "Get Download/Stream Link",
    content: `Generate secure audio stream URLs for specific media identifiers.

### Endpoint
\`\`\`http
GET /v2/stream/:id
\`\`\``,
    examples: {
      curl: `curl -X GET "https://api.silomusic.com/v2/stream/trk_9a8B7c" \\
  -H "Authorization: Bearer silo_live_58c281df779430ad88ee11a5bc"`,
      python: `import requests

url = "https://api.silomusic.com/v2/stream/trk_9a8B7c"
headers = {"Authorization": "Bearer silo_live_58c281df779430ad88ee11a5bc"}

response = requests.get(url, headers=headers)
print(response.json())`,
      node: `const axios = require('axios');

axios.get('https://api.silomusic.com/v2/stream/trk_9a8B7c', {
  headers: { 'Authorization': 'Bearer silo_live_58c281df779430ad88ee11a5bc' }
})
.then(response => console.log(response.data))
.catch(error => console.error(error));`,
      go: `package main

import (
\t"fmt"
\t"net/http"
\t"io"
)

func main() {
\tclient := &http.Client{}
\treq, _ := http.NewRequest("GET", "https://api.silomusic.com/v2/stream/trk_9a8B7c", nil)
\treq.Header.Set("Authorization", "Bearer silo_live_58c281df779430ad88ee11a5bc")
\tresp, _ := client.Do(req)
\tdefer resp.Body.Close()
\tbody, _ := io.ReadAll(resp.Body)
\tfmt.Println(string(body))
}`,
      java: `import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.net.URI;

public class Main {
    public static void main(String[] args) throws Exception {
        HttpClient client = HttpClient.newHttpClient();
        HttpRequest request = HttpRequest.newBuilder()
            .uri(URI.create("https://api.silomusic.com/v2/stream/trk_9a8B7c"))
            .header("Authorization", "Bearer silo_live_58c281df779430ad88ee11a5bc")
            .GET()
            .build();
        HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
        System.out.println(response.body());
    }
}`,
    },
    responseExample: `{
  "status": "success",
  "data": {
    "id": "trk_9a8B7c",
    "format": "mp3",
    "bitrate": "320kbps",
    "stream_url": "https://stream.silomusic.com/v2/stream/trk_9a8B7c.mp3?token=sig_981a8b9f7c"
  }
}`,
  },
  {
    id: "status",
    title: "System Status Check",
    content: `Monitor API system status directly via code.

### Endpoint
\`\`\`http
GET /v2/status
\`\`\``,
    examples: {
      curl: `curl -X GET "https://api.silomusic.com/v2/status"`,
      python: `import requests
response = requests.get("https://api.silomusic.com/v2/status")
print(response.json())`,
      node: `const axios = require('axios');
axios.get('https://api.silomusic.com/v2/status')
.then(response => console.log(response.data))
.catch(error => console.error(error));`,
      go: `package main

import (
\t"fmt"
\t"net/http"
\t"io"
)

func main() {
\tresp, _ := http.Get("https://api.silomusic.com/v2/status")
\tdefer resp.Body.Close()
\tbody, _ := io.ReadAll(resp.Body)
\tfmt.Println(string(body))
}`,
      java: `import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.net.URI;

public class Main {
    public static void main(String[] args) throws Exception {
        HttpClient client = HttpClient.newHttpClient();
        HttpRequest request = HttpRequest.newBuilder()
            .uri(URI.create("https://api.silomusic.com/v2/status"))
            .GET()
            .build();
        HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
        System.out.println(response.body());
    }
}`,
    },
    responseExample: `{
  "status": "success",
  "data": {
    "api": "healthy",
    "database": "online",
    "worker": "online",
    "uptime_seconds": 2592000
  }
}`,
  },
];

export const docsService = {
  async getChapters(): Promise<BaseResponse<DocChapter[]>> {
    try {
      return await apiClient.get<BaseResponse<DocChapter[]>>("/docs/chapters");
    } catch (error) {
      console.warn("Docs API unavailable, utilizing mock adapter fallback.", error);
      return {
        success: true,
        data: [...mockDocChapters],
      };
    }
  },
};

export default docsService;
