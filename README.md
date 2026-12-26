# utils-lib

A collection of reusable JavaScript utility functions built with modern JavaScript (ES Modules).

## Features

This library currently includes:

- **chunk()** — Splits an array into smaller groups.
- **unique()** — Removes duplicate values from an array.
- **groupBy()** — Groups array elements by a specified property.
- **once()** — Ensures a function executes only once.
- **memoized()** — Caches function results to avoid repeated calculations.
- **pick()** — Creates a new object with selected properties.
- **omit()** — Creates a new object excluding specified properties.
- **deepClone()** — Creates a recursive copy of objects and arrays.
- **EventEmitter** — Provides basic event registration, removal, and emission.

## Requirements

- Node.js (LTS recommended)
- npm

## Installation

Clone the repository:

```bash
git clone [REPOSITORY_URL]
```

Navigate into the project:

```bash
cd utils-lib
```

Install dependencies:

```bash
npm install
```

## Usage

Import the utilities using ES Modules:

```javascript
import { pick } from './src/pick.js';
import { omit } from './src/omit.js';
import { deepClone } from './src/deepClone.js';
import { EventEmitter } from './src/eventEmitter.js';
```

### pick()

```javascript
const user = {
    name: 'Alex',
    email: 'alex@mail.com',
    password: '123456'
};

const result = pick(user, ['name', 'email']);

console.log(result);
// { name: 'Alex', email: 'alex@mail.com' }
```

### omit()

```javascript
const user = {
    name: 'Alex',
    email: 'alex@mail.com',
    password: '123456'
};

const result = omit(user, ['password']);

console.log(result);
// { name: 'Alex', email: 'alex@mail.com' }
```

### deepClone()

```javascript
const original = {
    name: 'Alex',
    address: {
        city: 'Madrid'
    }
};

const copy = deepClone(original);

copy.address.city = 'Barcelona';

console.log(original.address.city);
// Madrid
```

**Note:** This implementation supports plain objects and arrays. It does not currently handle circular references or special objects such as Date, Map, and Set.

### EventEmitter

```javascript
const emitter = new EventEmitter();

function welcome(name) {
    console.log(`Welcome, ${name}!`);
}

emitter.on('login', welcome);

emitter.emit('login', 'Alex');
// Welcome, Alex!

emitter.off('login', welcome);
```

## Running Tests

Run the automated test suite with:

```bash
node --test
```

## Project Structure

```text
utils-lib/
├── src/
│   ├── chunk.js
│   ├── unique.js
│   ├── groupBy.js
│   ├── once.js
│   ├── memoized.js
│   ├── pick.js
│   ├── omit.js
│   ├── deepClone.js
│   ├── debounce.js
│   └── eventEmitter.js
├── test/
├── .gitignore
├── package.json
└── README.md
```

## Learning Objectives

This project explores core JavaScript concepts, including:

- Closures and scope
- Higher-order functions
- Array and object manipulation
- Recursion
- Prototypes and classes
- Asynchronous JavaScript
- Event-driven programming
- Automated testing with Node.js