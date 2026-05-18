# MyStore - Angular Single-Page E-commerce Application

Welcome to **MyStore**, a beautiful, premium, fully responsive single-page e-commerce application built using **Angular**. This storefront was developed as a capstone project for the Udacity Frontend Web Developer Nanodegree, demonstrating advanced Angular concepts like component scaffolding, parent-child event bindings, shared state services, template-driven forms with custom validations, route parameters, and highly refined visual designs.

---

## 🌟 Key Features

1. **Clean & Responsive Visual Design**: Includes glassmorphism details, vibrant color palettes, customized shadows, and smooth micro-animations for elements like buttons and badges.
2. **Product Catalog**: Retrieves dynamic product catalog data from static assets using Angular's `HttpClient` service and loops through items utilizing the `*ngFor` structural directive.
3. **Detailed Product Page**: Navigates dynamically using route parameters (`/product/:id`), displaying the product photo, title, price, description, and quantity selector.
4. **Sibling Data Sharing Service**: Facilitates smooth communication of shopping cart items between separate sibling components (such as detail view, product cards, and cart review page) through a shared Angular service (`CartService`).
5. **Interactive Shopping Cart**: Displays all shopping items with their quantities. Enables the user to change quantities using two-way `ngModel` data-binding and listens to changes using `(ngModelChange)` to dynamically calculate prices and update headers.
6. **Form Validation**: Evaluates customer details on the checkout page (Name >= 3 chars, Address >= 6 chars, Credit Card = 16 digits) with real-time feedback using clean visual styles and error banners, preventing invalid checkout submissions.
7. **Order Success Confirmation**: Routes the user to a dedicated confirmation screen displaying a success checkmark, order total, and the customer's name.

---

## 📂 Project Architecture & Component Hierarchy

The codebase is organized into modular components and services to maintain clean separation of concerns and scalable code:

```
src/app/
├── components/
│   ├── header/                      # Navigation header & dynamic count badge
│   ├── product-list/
│   │   ├── product-list.component   # Parent catalog component
│   │   └── product-item/            # Child component using @Input() & @Output()
│   ├── product-item-detail/         # Route-based detailed item page
│   ├── cart/                        # Cart page & validated checkout form
│   └── confirmation/                # Post-checkout order success details
├── models/
│   ├── product.model.ts             # Custom Product model interface
│   └── cart-item.model.ts           # Custom CartItem interface
├── services/
│   ├── product.service.ts           # Retrieves catalog list using HttpClient
│   └── cart.service.ts              # Handles state sharing, localStorage, & orders
├── app-routing.module.ts            # Configures SPA route paths
├── app.component.ts                 # Root component layout structure
└── app.module.ts                    # Root module declarations & dependency providers
```

---

## 🚀 Installation & Launch Guide

Follow these quick commands to install and start the storefront locally:

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) (v18+) and [npm](https://www.npmjs.com/) installed on your machine.

### 2. Install Dependencies
Run `npm install` inside the project root folder to install the required packages:
```bash
npm install
```

### 3. Run Development Server
To launch the Angular development server, run `ng serve` (or `npm run start`):
```bash
ng serve
```

### 4. Access the Application
Open your browser and navigate to:
```
http://localhost:4200/
```
The application will automatically reload whenever you modify any of the source files.

### 5. Build for Production
To compile and bundle the project for production, run:
```bash
ng build
```
This stores optimized static build artifacts inside the `dist/mystore` directory.

---

## 🛡️ Coding Standards & Styles

This application follows the **Udacity Frontend Nanodegree Style Guide** and Angular best practices:
* **Controlled Forms**: `ngModel` is used for form control inputs. For custom event handlers, `(ngModelChange)` is utilized instead of generic change event triggers.
* **Component Decorators**: Slices of data are passed cleanly down from the parent to child components via the `@Input()` decorator, and events are emitted back up via `@Output()` `EventEmitter`.
* **State Management**: A service (`CartService`) manages the state of the shopping cart, providing synchronous operations, toast alerts upon addition/removal, and localStorage persistence.
* **Routing**: Path parameters (`:id`) and router directives (`routerLink`, `routerLinkActive`, `<router-outlet>`) provide smooth SPA navigation with zero full-page reloads.
