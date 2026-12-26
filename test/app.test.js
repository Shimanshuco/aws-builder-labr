const test = require("node:test");
const assert = require("node:assert");
const app = require("../src/server");

test("routes respond", async () => {
    const server = app.listen(0);
    const base = `http://localhost:${server.address().port}`;
    try {
        const home = await fetch(base + "/");
        assert.strictEqual(home.status, 200);
        assert.match(await home.text(), /Successfully deployed on AWS!/);
        const health = await (await fetch(base + "/health")).json();
        assert.deepStrictEqual(health, { status: "healthy", application: "AWS Builder Lab" });
        assert.strictEqual((await fetch(base + "/status")).status, 200);
        assert.strictEqual((await fetch(base + "/missing")).status, 404);
    } finally {
        server.close();
    }
});
