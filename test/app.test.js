
const { test } = require("node:test");
const assert = require("node:assert");
const { getMessage } = require("../app");

test("Check application message", () => {
    assert.strictEqual(
        getMessage(),
        "Hello from Node.js Demo App!"
    );
});
