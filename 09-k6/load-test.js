import http from 'k6/http';
import { check, fail, sleep } from 'k6';

// test-api.k6.io has been retired and redirects to QuickPizza, its replacement
const BASE_URL = 'https://quickpizza.grafana.com';
const JSON_HEADERS = { 'Content-Type': 'application/json' };

export const options = {
  stages: [
    { duration: '30s', target: 10 }, // ramp up
    { duration: '1m', target: 10 },  // hold
    { duration: '15s', target: 0 },  // ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<800'],
    http_req_failed: ['rate<0.01'],
  },
};

// Runs once: register a unique user and log in
export function setup() {
  const credentials = JSON.stringify({ username: `qa_user_${Date.now()}`, password: 'Test1234' });

  const register = http.post(`${BASE_URL}/api/users`, credentials, { headers: JSON_HEADERS });
  if (!check(register, { 'register: status 201': (r) => r.status === 201 })) {
    fail(`Could not register: ${register.status}`);
  }

  const login = http.post(`${BASE_URL}/api/users/token/login`, credentials, { headers: JSON_HEADERS });
  if (!check(login, { 'login: status 200': (r) => r.status === 200 })) {
    fail(`Could not log in: ${login.status}`);
  }
  return { token: login.json('token') };
}

// Runs again and again for each virtual user
export default function (data) {
  const params = { headers: { ...JSON_HEADERS, Authorization: `Token ${data.token}` } };

  const list = http.get(`${BASE_URL}/api/ratings`, params);
  check(list, { 'list ratings: status 200': (r) => r.status === 200 });

  const create = http.post(`${BASE_URL}/api/ratings`, JSON.stringify({ stars: 5, pizza_id: 1 }), params);
  check(create, { 'create rating: status 201': (r) => r.status === 201 });

  sleep(1);
}
