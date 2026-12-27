import { expect, test } from "bun:test";

const html = await Bun.file(
  new URL("./public/index.html", import.meta.url),
).text();
const script = html.split("<script>")[1].split("</script>")[0];
const key = "shortlife.v3";
const config = {
  name: "Ada",
  birth: "1980-01-01",
  sex: "female",
  country: "Belgium",
};

// blocked: "writes" is a full quota, where reads and removals still work; "all"
// is blocked site data, where every localStorage access throws.
function load(fields = {}, { blocked = false, expectancy } = {}) {
  const data = new Map([
    [key, JSON.stringify({ ...config, ...fields })],
    [key + ".b", "0.70"],
  ]);
  const storage = {
    getItem(k) {
      if (blocked === "all") throw Error("blocked");
      return data.get(k) ?? null;
    },
    setItem(k, v) {
      if (blocked) throw Error("blocked");
      data.set(k, v);
    },
    removeItem(k) {
      if (blocked === "all") throw Error("blocked");
      data.delete(k);
    },
  };
  const nodes = {};
  const document = {
    documentElement: { style: { setProperty() {} } },
    createElement: () => ({}),
    getElementById(id) {
      return (nodes[id] ??= {
        children: [],
        style: {},
        value: "",
        appendChild() {},
        classList: { toggle() {}, remove() {} },
        addEventListener(event, handler) {
          this[event] = handler;
        },
      });
    },
  };
  const frames = new Set();
  // Simulate a damaged table before restore runs.
  const source =
    expectancy === undefined
      ? script
      : script.replace(
          "(function restore()",
          `LE.Belgium[1] = ${expectancy}; (function restore()`,
        );
  const run = new Function(
    "document",
    "localStorage",
    "requestAnimationFrame",
    "cancelAnimationFrame",
    "setTimeout",
    source,
  );
  run(
    document,
    storage,
    (fn) => {
      frames.add(fn);
      return fn;
    },
    (fn) => frames.delete(fn),
    () => 0,
  );
  return {
    nodes,
    data,
    ticking: () => [...frames].some((fn) => fn.name === "render"),
  };
}

test("valid config opens the ticking front", () => {
  const { nodes, ticking } = load();
  expect(nodes.faceFront.inert).toBe(false);
  expect(nodes.country.value).toBe("Belgium");
  expect(ticking()).toBe(true);
});

for (const country of [
  "Unknown",
  "constructor",
  "__proto__",
  { toString: null },
  ["Belgium"],
  undefined,
]) {
  test(`World fallback for ${JSON.stringify(country)}`, () => {
    const { nodes, ticking } = load({ country });
    expect(nodes.country.value).toBe("World");
    expect(ticking()).toBe(true);
  });
}

for (const birth of [
  "invalid",
  ["1980-01-01"],
  { toString: null },
  "2999-01-01",
]) {
  test(`reject birthday ${JSON.stringify(birth)}`, () => {
    const { nodes, ticking } = load({ birth });
    expect(nodes.faceBack.inert).toBe(false);
    expect(nodes.setup.hidden).toBe(false);
    expect(ticking()).toBe(false);
  });
}

for (const expectancy of [0, -1, NaN, Infinity]) {
  test(`reject expectancy ${expectancy}`, () => {
    const { nodes, ticking } = load({}, { expectancy });
    expect(nodes.setup.hidden).toBe(false);
    expect(ticking()).toBe(false);
  });
}

test("valid config loads without Object.hasOwn (Safari before 15.4)", () => {
  const { hasOwn } = Object;
  Object.hasOwn = undefined;
  let page;
  try {
    page = load();
  } finally {
    Object.hasOwn = hasOwn;
  }
  expect(page.nodes.country.value).toBe("Belgium");
  expect(page.ticking()).toBe(true);
});

for (const blocked of [false, "writes", "all"]) {
  test(`reset with blocked = ${blocked}`, () => {
    const { nodes, data, ticking } = load({}, { blocked });
    nodes.bFlip.click();
    nodes.bEdit.click();
    nodes.reset.click();
    expect(ticking()).toBe(false);
    expect(nodes.setup.hidden).toBe(false);
    expect(nodes.name.value).toBe("");
    expect(nodes.birth.value).toBe("");
    expect(nodes.country.value).toBe("Belgium");
    expect(data.has(key)).toBe(blocked === "all");
    expect(data.get(key + ".b")).toBe("0.70");
    expect(nodes.hint.textContent).toContain(
      blocked === "all" ? "were not removed" : "Personal data",
    );
  });
}

test("failed save keeps the clock running and warning visible", () => {
  const { nodes, ticking } = load({}, { blocked: "writes" });
  nodes.bFlip.click();
  nodes.bEdit.click();
  nodes.program.click();
  expect(nodes.faceBack.inert).toBe(false);
  expect(nodes.setup.hidden).toBe(false);
  expect(nodes.hint.textContent).toContain("did not save");
  expect(ticking()).toBe(true);
});

test("reset after an unsaved program does not say settings may return", () => {
  const { nodes, ticking } = load({}, { blocked: "all" });
  expect(ticking()).toBe(false);
  nodes.sex.click({
    target: { closest: () => ({ dataset: { sex: "female" } }) },
  });
  nodes.birth.value = config.birth;
  nodes.program.click();
  expect(nodes.hint.textContent).toContain("did not save");
  expect(ticking()).toBe(true);
  nodes.reset.click();
  expect(nodes.hint.textContent).toContain("Any settings saved earlier");
  expect(nodes.hint.textContent).not.toContain("reappear");
  expect(ticking()).toBe(false);
});
