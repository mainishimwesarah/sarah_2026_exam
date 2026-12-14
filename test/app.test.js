 const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { spawn } = require('node:child_process');

const BASE_URL = 'http://localhost:3307';
let server;

before(async () => {
    server = spawn('node', ['server.js'], {
        env: { ...process.env, PORT: '3307' }
    });

    let ready = false;

    for (let i = 0; i < 30; i++) {
        try {
            const response = await fetch(BASE_URL);
            if (response.ok) {
                ready = true;
                break;
            }
        } catch (error) {
            await new Promise(resolve => setTimeout(resolve, 200));
        }
    }

    assert.ok(ready, 'BMI application failed to start');
});

after(() => {
    if (server) server.kill();
});

test('Home page should open', async () => {
    const response = await fetch(BASE_URL);
    assert.equal(response.status, 200);
});

test('BMI chart should open', async () => {
    const response = await fetch(`${BASE_URL}/chart`);
    assert.equal(response.status, 200);
});

test('BMI calculation should return correct result', async () => {
    const response = await fetch(BASE_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
            weight: '70',
            height: '1.75'
        })
    });

    const result = await response.text();

    assert.equal(response.status, 200);
    assert.match(result, /22\.86/);
});
