const out = document.querySelector("#log");

if (!WebAssembly.Component) {
  out.classList.add("error");
  out.textContent =
    "No native component support. In Firefox Nightly, enable " +
    "javascript.options.wasm_components in about:config.";
  throw new Error("No component support");
}

const url = new URL("../../wat/hello-world/native/hello.wasm", import.meta.url);
const bytes = await (await fetch(url)).arrayBuffer();
const component = new WebAssembly.Component(bytes);
const instance = new WebAssembly.ComponentInstance(component, {
  log(msg) {
    out.append(msg, "\n");
  },
});
instance.exports.run();
