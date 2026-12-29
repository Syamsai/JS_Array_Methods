# JavaScript Concepts and Array Methods

Practice files and interview-prep notes on core **JavaScript** concepts.

## Contents

| File | What it covers |
|---|---|
| [`js_array_methods.js`](js_array_methods.js) | `Array.prototype.reduce()` patterns, listed below |
| [`index.js`](index.js) and [`index.html`](index.html) | `call`, `apply` and `bind`, plus a custom **bind polyfill** (`Function.prototype.mybind`) |
| [`About_this_keyword.js`](About_this_keyword.js) | How `this` behaves in each invocation type, listed below. Based on [this article](https://dmitripavlutin.com/gentle-explanation-of-this-in-javascript/) |
| `callback_index.js` and `callback_index.html` | Currently identical copies of `index.js` and `index.html` |

The `reduce()` patterns in `js_array_methods.js`:
- summing numbers
- counting occurrences
- flattening nested arrays
- running promises one after another (fetches the JSONPlaceholder API)
- grouping objects by a key

The invocation types in `About_this_keyword.js`:
- function invocation, in normal and strict mode
- method invocation
- constructor invocation
- indirect invocation (`call` and `apply`)
- bound functions
- arrow functions

`index.js` also contains commented notes on these topics:
- hoisting
- **debouncing**
- **closures**
- `async` vs `defer` scripts
- event **bubbling and capturing**
- event **delegation**
- **currying**, including the classic infinite currying problem `sum(1)(2)(3)()`

## Running

```bash
node js_array_methods.js     # Node 18+ (uses the built-in fetch)
```

For the browser examples, open `index.html` and check the DevTools console.
