# Learn TypeScript

![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![React](https://img.shields.io/badge/React_Props-Typed-61DAFB?style=for-the-badge&logo=react&logoColor=black)

A structured, hands-on reference and code archive covering core TypeScript conceptsâ€”from static type annotations and control flow to interfaces, generics, ES modules, and strongly typed React props.

---

## Table of Contents

- [Repository Curriculum](#repository-curriculum)
- [Quick Start](#quick-start)
- [Core TypeScript Architecture](#core-typescript-architecture)
- [Type System & Annotations](#type-system--annotations)
- [React Props with TypeScript](#react-props-with-typescript)

---

## Repository Curriculum

| # | Module | Key Concepts Covered | Files |
| :--- | :--- | :--- | :--- |
| **01** | **[Getting Started](./01-getting-started)** | Compiler setup, basic execution | `hello-world.ts` |
| **02** | **[Basic Types](./02-basic-types)** | Primitives, arrays, tuples, enums, unions, type aliases, inference | `any-type.ts`, `arrays.ts`, `boolean.ts`, `enums.ts`, `never-type.ts`, `number.ts`, `objects.ts`, `string-literal-types.ts`, `string.ts`, `tuples.ts`, `type-aliases.ts`, `type-annotation.ts`, `type-inference.ts`, `union-types.ts`, `void-type.ts` |
| **03** | **[Control Flow](./03-control-flow)** | Conditionals, switch statements, loops, loop controls | `break.ts`, `continue.ts`, `do-while.ts`, `for.ts`, `if-else.ts`, `switch.ts`, `while.ts` |
| **04** | **[Functions](./04-functions)** | Function signatures, overloading, optional, default & rest parameters | `default-parameters.ts`, `function-overloading.ts`, `function-types.ts`, `functions.ts`, `optional-parameters.ts`, `rest-parameters.ts` |
| **05** | **[Classes](./05-classes)** | OOP, inheritance, access modifiers, getters/setters, abstract & static members | `abstract-classes.ts`, `access-modifiers.ts`, `classes.ts`, `getters-setters.ts`, `inheritance.ts`, `readonly-modifier.ts`, `static-methods-properties.ts` |
| **06** | **[Interfaces](./06-interfaces)** | Object contracts, interface inheritance | `extending-interfaces.ts`, `interfaces.ts` |
| **07** | **[Advanced Types](./07-advanced-types)** | Intersection types, type guards, assertions, casting | `intersection-types.ts`, `type-assertions.ts`, `type-casting.ts`, `type-guards.ts` |
| **08** | **[Generics](./08-generics)** | Reusable generic functions, classes, interfaces, and constraints | `generic-classes.ts`, `generic-constraints.ts`, `generic-interfaces.ts`, `generics.ts` |
| **09** | **[Modules](./09-modules)** | Modular architecture, `import`/`export` patterns | `app.ts`, `email-validator.ts`, `validator.ts` |

---

## Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/farhan1386/learn-typescript.git
   cd learn-typescript
   ```

2. **Install dependencies**
   ```bash
   npm init -y
   npm install -D typescript tsx @types/node
   ```

3. **Execute any TypeScript file directly**
   ```bash
   npx tsx 01-getting-started/hello-world.ts
   ```
---

## Core TypeScript Architecture

TypeScript is a strongly typed superset of JavaScript that compiles down to clean, standards-compliant JavaScript. It introduces compile-time type safety, interfaces, and object-oriented constructs while remaining 100% compatible with the JavaScript ecosystem.

### TypeScript vs. JavaScript

| Dimension | TypeScript | JavaScript |
| :--- | :--- | :--- |
| **Type Checking** | Static typing (verified at compile time) | Dynamic typing (evaluated at runtime) |
| **Paradigm** | Object-Oriented & Functional | Multi-paradigm Scripting |
| **Parameter Contracts** | Enforces structural types at compile time | No built-in parameter enforcement |
| **Tooling & Refactoring** | Deep static analysis, safe symbol renaming | Limited type inference |

### Architectural Components

1. **The Language:** Encompasses TypeScript syntax, keywords, interfaces, generics, and type annotations.
2. **The Compiler (`tsc`):** Validates types and transpiles `.ts` / `.tsx` source code into target ECMAScript versions.
3. **The Language Service:** Powers editor intelligenceâ€”autocompletion, signature help, diagnostics, and automated refactoring.

### Key Advantages & Trade-offs

* **Advantages:**
  * **Early Bug Detection:** Catches null/undefined errors (`strictNullChecks`) and type mismatches before execution.
  * **Self-Documenting Code:** Explicit contracts make large codebases easier to onboard and maintain.
  * **Seamless JS Interop:** Integrates with existing JavaScript libraries via `.d.ts` declaration files.
* **Trade-offs:**
  * Requires a compilation step (`tsc` or a bundler) before browser execution.
  * Un-typed third-party JavaScript packages require community type definitions (`@types/*`).

---

## Type System & Annotations

### Variable Scoping

| Keyword | Scope | Reassignable | Re-declarable | Best Practice |
| :--- | :--- | :--- | :--- | :--- |
| `const` | Block | No | No | Default choice for immutable bindings |
| `let` | Block | Yes | No | Use when a variable's value must change |
| `var` | Function | Yes | Yes | Avoid in modern TypeScript |

```typescript
const MAX_LIMIT: number = 5000;
let activeStock: number = 100;
```

### Type Categories & Explicit Annotations

TypeScript organizes types into **Primitives** (`string`, `number`, `boolean`, `null`, `undefined`, `symbol`, `bigint`), **Object Types** (objects, arrays, functions, classes, interfaces), and **Advanced Types** (unions, intersections, tuples, generics).

```typescript
// Primitives & Union Types
let price: number = 700;
let isAvailable: boolean = true;
let productId: string | number = "PROD-10";

// Arrays & Objects
let catalog: string[] = ["Phone", "Tablet", "Laptop"];
let product: { name: string; price: number } = {
  name: "Phone",
  price: 700,
};

// Functions
function calculateTotal(basePrice: number, tax: number): number {
  return basePrice + tax;
}

// Classes
class Store {
  constructor(public readonly id: number) {}
}
```
---

## React Props with TypeScript

Props (properties) are read-only inputs passed from parent components to child components. Defining prop contracts with `type` or `interface` guarantees type safety across component boundaries.

### 1. Basic Props
```tsx
type WelcomeProps = {
  username: string;
};

const WelcomeBanner = ({ username }: WelcomeProps) => {
  return <h1>Hello, {username}</h1>;
};
```

### 2. Multiple Props
```tsx
type ProductCardProps = {
  title: string;
  price: number;
  inStock: boolean;
};

const ProductCard = ({ title, price, inStock }: ProductCardProps) => {
  return (
    <div>
      {title} â€” ${price} ({inStock ? "In Stock" : "Out of Stock"})
    </div>
  );
};
```

### 3. Arrays & Event Callback Props
```tsx
type ActionButtonProps = {
  label: string;
  count: number;
  tags: string[];
  onClickAction: () => void;
};
```

### 4. Nested Object Props
```tsx
type UserProfile = {
  name: string;
  email: string;
};

type ProfileProps = {
  user: UserProfile;
};

const ProfileDisplay = ({ user }: ProfileProps) => {
  return (
    <p>
      {user.name} ({user.email})
    </p>
  );
};
```

### 5. Object Array Props
```tsx
type CatalogItem = {
  id: number;
  title: string;
};

type CatalogListProps = {
  products: CatalogItem[];
};

const CatalogList = ({ products }: CatalogListProps) => {
  return (
    <ul>
      {products.map((item) => (
        <li key={item.id}>{item.title}</li>
      ))}
    </ul>
  );
};
```

### 6. Component-to-Component Prop Drilling
```tsx
type ChildProps = {
  code: string;
};

const ChildComponent = ({ code }: ChildProps) => <span>{code}</span>;

type ParentProps = {
  token: string;
};

const ParentComponent = ({ token }: ParentProps) => {
  return <ChildComponent code={token} />;
};
```

### 7. Destructuring & Union Literal Props
```tsx
type AlertProps = {
  title: string;
  variant: "success" | "warning" | "error";
};

const AlertBox = ({ title, variant }: AlertProps) => {
  return <div className={`alert-${variant}`}>{title}</div>;
};
```

---

## License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).


