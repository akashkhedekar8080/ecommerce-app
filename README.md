# E-commerce Application

A modern, production-ready e-commerce application built with **Angular 20**, featuring advanced state management with **NgRx**, responsive design, and professional architecture patterns.

## ✨ Features

### 📋 User Stories Implemented

1. **Product Display**
   - ✅ View products in **grid** or **vertical/list** layout with toggle
   - ✅ Each product displays: image, price, title, description, and "Add to Cart" button
   - ✅ Responsive product cards with hover effects
   - ✅ Category filtering

2. **Pagination**
   - ✅ Display **5 products per page** by default
   - ✅ Pagination controls with customizable page sizes (5, 10, 25, 50, 100)
   - ✅ Page navigation with first/previous/next/last buttons
   - ✅ Smooth scroll to top on page change

3. **Shopping Cart**
   - ✅ One-click "Add to Cart" functionality
   - ✅ Success notifications on cart actions
   - ✅ Persistent cart with localStorage
   - ✅ Real-time cart count badge in header

4. **Navigation**
   - ✅ Dynamic header with route-based configuration
   - ✅ Cart icon with item count badge
   - ✅ Home button for quick navigation
   - ✅ Back button on cart page

5. **Cart Management**
   - ✅ View all cart items with complete details
   - ✅ Increment/decrement quantities (minimum 1)
   - ✅ Remove items from cart with confirmation
   - ✅ Real-time total cart value calculation
   - ✅ Empty cart state with call-to-action
   - ✅ Clear all items functionality

## 🏗️ Architecture

### Project Structure

```
src/app/
├── 📂 layouts/                    # Page layouts
│   ├── main-layout/              # Main layout with header
│   └── components/
│       └── header/               # Dynamic header component
│
├── 📂 core/                       # Singleton services (App-wide)
│   ├── constants/
│   │   ├── api-endpoints.constant.ts    # API URL definitions
│   │   └── app.constant.ts              # App constants, messages, config
│   ├── models/
│   │   ├── api.model.ts                 # API interfaces
│   │   ├── cart.model.ts                # Cart interfaces
│   │   └── header-config.model.ts       # Header configuration
│   ├── services/
│   │   ├── api.service.ts               # HTTP wrapper service
│   │   └── notification.service.ts      # Toast notifications
│   └── interceptors/
│       ├── auth.interceptor.ts  # Add auth, headers, logging
│       └── error.interceptor.ts    # Global error handling
│
├── 📂 features/                   # Business features (Lazy-loaded)
│   ├── home/                     # Landing page
│   |   ├── components/
│   |   │   └── home/
│   |   └── pages/
│   |        └── home-page/
│   ├── products/
│   │   ├── components/
│   │   │   ├── product-list/         # Main product page (Smart)
│   │   ├── models/
│   │   │   └── product.model.ts      # Product interfaces
│   │   └── services/
│   │   |   └── product.service.ts    # Product API calls
│   |   └── pages/
│   |       └── product-page/            # Product management (Smart)
│   └── cart/
│       ├── components/
│       │   └── cart-item/            # Cart item display (Dumb)
│       └── pages/
│           └── cart-page/            # Cart management (Smart)
│
├── 📂 store/                      # NgRx State Management
│   ├── product/
│   │   ├── product.actions.ts         # Product actions
│   │   ├── product.reducer.ts         # Product state & reducer
│   │   ├── product.effects.ts         # API side effects
│   │   └── product.selectors.ts       # State queries
│   ├── cart/
│   │   ├── cart.actions.ts            # Cart actions
│   │   ├── cart.reducer.ts            # Cart state & reducer
│   │   └── cart.selectors.ts          # Cart queries
│   └── index.ts                       # AppState export
│
├── 📂 shared/                     # Reusable components
│   ├── components/               # UI components (buttons, cards, etc.)
│   ├── pipes/                   # Custom pipes
│   └── directives/              # Custom directives
│
├── app.component.ts              # Root component
├── app.routes.ts                # Route configuration
└── app.config.ts                # App configuration & providers
```

### Architecture Principles

#### **1. Smart vs Dumb Components**

**Smart Components (Container)**

- Connect to NgRx Store
- Dispatch actions
- Handle business logic
- Examples: `ProductListComponent`, `CartPageComponent`

**Dumb Components (Presentational)**

- Receive data via `input()`
- Emit events via `output()`
- No store connection
- Pure display logic
- Examples: `ProductCardComponent`, `CartItemComponent`

#### **2. State Management Flow**

```
Component (dispatch action)
    ↓
NgRx Action
    ↓
NgRx Effect (API call)
    ↓
Service → API
    ↓
Effect (dispatch success/failure)
    ↓
Reducer (update state)
    ↓
Selector (query state)
    ↓
Component (via toSignal)
    ↓
Template (auto-update)
```

#### **3. Service Layer Architecture**

```
ProductService (Feature-specific)
    ↓
ApiService (Core HTTP wrapper)
    ↓
HttpClient (Angular)
    ↓
Interceptors (Auth, Logging, Errors)
    ↓
Server
```

#### **4. Layout System**

- **MainLayoutComponent**: Header + content + footer (optional)
- **Header**: Dynamic based on route data
- **Route Data**: Configure header per page

```typescript
{
  path: 'products',
  data: {
    headerConfig: {
      title: 'Products',
      showCartButton: true,
      showHomeButton: true
    }
  }
}
```

## 🛠️ Technology Stack

### Core Technologies

- **Angular 20** - Latest version with signals, standalone components
- **TypeScript 5.x** - Strict mode enabled
- **RxJS 7.x** - Reactive programming
- **NgRx 18.x** - State management (Store, Effects, Selectors)

### UI & Styling

- **Angular Material 18** - Material Design 3 components
- **SCSS** - Modern CSS with variables, mixins, nesting
- **Responsive Design** - Mobile-first approach

### Code Quality

- **ESLint** - Code linting with Angular rules
- **Prettier** - Code formatting
- **TypeScript Strict Mode** - Maximum type safety

### Development Tools

- **Angular CLI 20** - Project scaffolding and build
- **Vite/esbuild** - Fast build tooling
- **Chrome DevTools** - Debugging
- **Redux DevTools** - NgRx state debugging

## 🚀 Getting Started

### Prerequisites

```bash
Node.js 18.x or higher
npm 9.x or higher
```

### Installation

```bash
# 1. Clone repository
git clone <repository-url>
cd ecommerce-app

# 2. Install dependencies
npm install

# 3. Start development server
npm start

# 4. Open browser
Navigate to http://localhost:4200
```

### Available Scripts

```bash
npm start              # Start dev server (port 4200)
npm run build          # Build for development
npm run build:prod     # Build for production (optimized)
npm run lint           # Run ESLint
npm run lint:fix       # Fix ESLint errors
npm run format         # Format code with Prettier
npm run format:check   # Check code formatting
npm test               # Run unit tests
```

## 📱 Application Pages

### 1. Home Page (`/`)

- **Purpose**: Landing/welcome page
- **Features**:
  - Hero section with welcome message
  - Featured products (6 items)
  - "View All Products" button
- **Header**: Cart icon only

### 2. Products Page (`/products`)

- **Purpose**: Full product catalog
- **Features**:
  - Grid/List layout toggle
  - Category filter
  - Pagination (5 products per page)
  - Product search
  - Add to cart
- **Header**: Home + Cart icons

### 3. Cart Page (`/cart`)

- **Purpose**: Shopping cart management
- **Features**:
  - Cart items list
  - Quantity controls (increment/decrement)
  - Remove items
  - Total cart value
  - Checkout button
  - Empty cart state
- **Header**: Home + Back buttons (no cart icon)

## 🎨 Key Features

### Modern Angular 20 Features

**Signals**

```typescript
readonly cartCount = toSignal(this.store.select(selectCartItemCount));
readonly products = computed(() => this.allProducts().slice(0, 5));
```

**New Control Flow Syntax**

```html
@if (loading()) {
<mat-spinner />
} @for (product of products(); track product.id) {
<app-product-card [product]="product" />
}
```

**Signal Inputs/Outputs**

```typescript
product = input.required<Product>();
addToCartClick = output<Product>();
```

### State Management

**NgRx Store Structure**

```typescript
AppState {
  products: {
    products: Product[],
    loading: boolean,
    error: string | null
  },
  cart: {
    items: CartItem[]
  }
}
```

**Cart Persistence**

- Load on app initialization
- Survives page refresh

### Responsive Design

- **Desktop**: 3-4 products per row
- **Tablet**: 2 products per row
- **Mobile**: 1 product per row, vertical layout
- **Touch-friendly**: Large buttons, proper spacing

## 🔒 Best Practices Implemented

### Code Quality

- ✅ TypeScript strict mode
- ✅ ESLint with Angular rules
- ✅ Prettier formatting
- ✅ No `any` types
- ✅ Proper error handling

### Architecture

- ✅ Separation of concerns (Core/Features/Shared)
- ✅ Single responsibility principle
- ✅ DRY (Don't Repeat Yourself)
- ✅ Smart/Dumb component pattern
- ✅ Service layer abstraction

### Performance

- ✅ Lazy-loaded routes
- ✅ OnPush change detection
- ✅ Signal-based reactivity
- ✅ Production build optimization
- ✅ Code splitting

### Angular Patterns

- ✅ Standalone components
- ✅ Route data configuration
- ✅ HTTP interceptors
- ✅ Environment-based configuration

## 📊 State Management Details

### Cart State

```typescript
{
  items: [
    {
      product: { id, title, price, ... },
      quantity: 2
    }
  ]
}
```

**Selectors:**

- `selectCartItems` - All cart items
- `selectCartItemCount` - Total item count
- `selectCartTotalValue` - Total price
- `selectIsCartEmpty` - Empty state check

**Actions:**

- `addToCart` - Add product to cart
- `removeFromCart` - Remove product
- `incrementQuantity` - Increase quantity
- `decrementQuantity` - Decrease quantity
- `clearCart` - Empty cart
- `loadCart` - Load from storage
- `saveCart` - Save to storage

### Product State

```typescript
{
  products: Product[],
  loading: boolean,
  error: string | null,
  categories: string[],
  selectedCategory: string | null
}
```

**Effects:**

- `loadProducts$` - Fetch all products
- `loadCategories$` - Fetch categories
- `loadProductById$` - Fetch single product

## 🌐 API Integration

**Base URL**: `https://fakestoreapi.com`

**Endpoints:**

- `GET /products` - Get all products
- `GET /products/:id` - Get single product
- `GET /products/categories` - Get categories
- `GET /products/category/:category` - Filter by category

**Features:**

- Automatic timeout (30 seconds)
- Retry logic for GET requests (2 attempts)
- User-friendly error messages
- Loading states
- Error handling

## 🎯 Future Enhancements

- [ ] User authentication
- [ ] Product search functionality
- [ ] Product filters (price range, rating)
- [ ] Product detail page
- [ ] Checkout process
- [ ] Order history
- [ ] User profile
- [ ] Wishlist functionality
- [ ] Product reviews and ratings
- [ ] Real-time inventory updates

## 📄 License

This project is for educational and demonstration purposes.

**Built with ❤️ using Angular 20**
