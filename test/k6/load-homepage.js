import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
  scenarios: {
    ramp_up_users: {
      executor: 'ramping-vus', // Ramps VUs up and down
      startVUs: 0, // Start with 0 users
      stages: [
        { duration: '30s', target: 200 }, // Ramp up to 200 VUs over 30s
      ],
    },
  },
  thresholds: {
    http_req_duration: ['p(95)<1000'],
  },
};

export default function loadTest() {
  let response1 = http.get('https://pig.shpsm.dev/');
  check(response1, { 'status is 200': (r) => r.status === 200 });
  sleep(1);
}
