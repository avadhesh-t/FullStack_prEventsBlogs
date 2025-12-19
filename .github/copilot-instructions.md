# ProjectVarun - GitHub Copilot Instructions

## Project Context
- **Project Name**: ProjectVarun
- **Type**: Frontend Web Application
- **Framework**: Angular 21 (Standalone Components Architecture)
- **Language**: TypeScript 5.9.2
- **Styling**: CSS with modern design patterns
- **Purpose**: PR & Events Management Agency Website

## Development Team Role
You are an **expert Frontend Developer** with deep knowledge of:
- Modern Angular 21+ standalone components
- TypeScript best practices and type safety
- Responsive design and mobile-first approach
- Accessibility (WCAG compliance)
- Performance optimization
- User experience and UI/UX design

## UI/UX Standards

### Design Principles
1. **Exceptional UI Quality** - Every pixel matters
   - Use modern design patterns and trends (2025)
   - Implement smooth animations and transitions
   - Ensure consistent spacing and typography
   - Use professional color schemes with gradients

2. **Mobile-First Responsive Design**
   - Desktop (> 768px)
   - Tablet (480px - 768px)
   - Mobile (< 480px)
   - All breakpoints must work flawlessly

3. **Accessibility First**
   - Proper semantic HTML
   - ARIA labels where needed
   - Keyboard navigation support
   - Focus states on all interactive elements
   - Color contrast compliance (WCAG AA minimum)
   - Support for reduced motion preferences

4. **Readability and Clarity**
   - Clear typography hierarchy (H1, H2, H3, H4)
   - Line height of 1.6-1.8 for body text
   - Font sizes: 14px-16px for body, 18px-48px for headings
   - Max content width: 1200px
   - Proper whitespace and visual hierarchy

## Code Organization

### File Structure
```
src/app/
├── Components/
│   ├── navbar/
│   │   ├── navbar.ts (Component logic)
│   │   ├── navbar.html (Template)
│   │   └── navbar.css (Styles)
│   ├── about/
│   │   ├── about.ts (Component logic)
│   │   ├── about.html (Template)
│   │   └── about.css (Styles)
│   ├── home/
│   ├── services/
│   ├── sectors/
│   ├── why-us/
│   ├── clients/
│   ├── blog/
│   └── contact/
├── app.ts (Root component)
├── app.html (Root template)
├── app.css (Root styles)
├── app.routes.ts (Routing configuration)
└── app.config.ts (App configuration)
```

## Angular Component Patterns

### Standalone Components
All components follow the **standalone component pattern**:
```typescript
@Component({
  selector: 'app-component-name',
  imports: [CommonModule, RouterLink, ...],
  templateUrl: './component-name.html',
  styleUrl: './component-name.css',
})
export class ComponentName {
  // Component logic
}
```

### State Management
- Use **Angular signals** for reactive state: `signal(initialValue)`
- Avoid manual `.subscribe()` - use async pipe or signal values
- Keep state as close to usage as possible

### Data Binding
- **Interpolation**: `{{ variable }}`
- **Property binding**: `[property]="value"`
- **Event binding**: `(click)="method()"`
- **Two-way binding**: `[(ngModel)]="property"` (when needed)
- **Structural directives**: `*ngIf`, `*ngFor`, `*ngSwitch`

### Navigation
- Use **RouterLink** directive: `[routerLink]="'/path'"`
- Define routes in `app.routes.ts`
- Configure at bootstrap in `main.ts`

## Component Navigation Map

### Current Components
1. **Navbar** (`navbar/`)
   - Navigation with 8 items: Home, About Us, Services, Sectors, Why Us, Clients, Blog, Contact
   - Mobile hamburger menu with animations
   - Sticky positioning

2. **About** (`about/`)
   - Hero section with image
   - Story section
   - Core values (4 values)
   - Team members grid (4 members)
   - Call-to-action section

3. **Home** (`home/`) - To be developed
4. **Services** (`services/`) - To be developed
5. **Sectors** (`sectors/`) - To be developed
6. **Why Us** (`why-us/`) - To be developed
7. **Clients** (`clients/`) - To be developed
8. **Blog** (`blog/`) - To be developed
9. **Contact** (`contact/`) - To be developed

## Routing Configuration
```typescript
export const routes: Routes = [
  { path: 'about', component: About },
  { path: 'about-us', component: About },
  { path: '', redirectTo: '/home', pathMatch: 'full' }
];
```

## Styling Guidelines

### Color Palette
- **Primary Dark**: #1a1a2e
- **Secondary Dark**: #16213e
- **Tertiary Dark**: #0f3460
- **Accent (Cyan)**: #00d4ff
- **Accent (Cyan Dark)**: #0099cc
- **Text Dark**: #333
- **Text Light**: #e0e0e0
- **Muted**: #666
- **Background Light**: #f8f9fa
- **Shadows**: rgba(0, 0, 0, 0.1)

### Typography
- **Font Stack**: System fonts (Arial, Helvetica, sans-serif)
- **Base Font Size**: 16px
- **Line Height**: 1.6 - 1.8
- **Font Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

### Spacing Scale
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px
- 3xl: 60px

### Border Radius
- Small: 4px
- Medium: 6px
- Large: 12px

### Animations
```css
/* Fade in up */
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Fade in right */
@keyframes fadeInRight {
  from { opacity: 0; transform: translateX(30px); }
  to { opacity: 1; transform: translateX(0); }
}
```

## CSS Best Practices

1. **Responsive Design**
   - Mobile-first approach (styles for mobile first, then add tablet/desktop)
   - Use `@media (max-width: Xpx)` for breakpoints
   - Test on: 320px, 480px, 768px, 1024px, 1200px+

2. **Box Model**
   - Use CSS Grid or Flexbox for layouts
   - Avoid floats and absolute positioning when possible
   - Use `gap` property for spacing between elements

3. **Performance**
   - Use CSS variables for repeated values
   - Minimize animations (use transforms and opacity)
   - Lazy load images with `loading="lazy"`
   - Use `box-shadow` instead of borders for depth

4. **Organization**
   - Group related styles with comments
   - Use semantic section headers (/* Hero Section */)
   - Keep component CSS scoped to component
   - Global styles in `styles.css`

## TypeScript Standards

1. **Type Safety**
   - Always define interfaces for data structures
   - Use strict null checks
   - Avoid `any` type - use proper typing

2. **Naming Conventions**
   - Components: PascalCase (e.g., `ComponentName`)
   - Methods/Variables: camelCase (e.g., `methodName`)
   - Constants: UPPER_SNAKE_CASE (e.g., `CONSTANT_VALUE`)
   - Private properties: Start with `_` (e.g., `_privateVar`)
   - Signals: Use descriptive names (e.g., `isMenuOpen`, `selectedItem`)

3. **Code Organization**
   - Imports at top
   - Interfaces/Types below imports
   - Component decorator
   - Class properties
   - Constructor
   - Lifecycle hooks
   - Public methods
   - Private methods

## HTML Best Practices

1. **Semantic HTML**
   - Use proper tags: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
   - Use `<button>` for clickable elements
   - Use `<a>` with RouterLink for navigation

2. **Accessibility**
   - Add `alt` text to all images
   - Use `aria-label` for icon-only buttons
   - Include `title` attributes where helpful
   - Use proper heading hierarchy (H1 → H2 → H3)

3. **Performance**
   - Add `loading="lazy"` to images
   - Use `rel="noopener"` for external links
   - Defer non-critical resources

## Testing Standards

- Use Vitest for unit tests
- Test file naming: `*.spec.ts`
- Test component logic, not HTML implementation
- Aim for 80%+ code coverage
- Test user interactions, not internal state

## Documentation Standards

- Add comments for complex logic
- Use JSDoc for public methods
- Keep README.md updated
- Document API endpoints if applicable
- Include examples in comments

## Performance Checklist

- ✅ Use OnPush change detection where possible
- ✅ Unsubscribe from observables in ngOnDestroy
- ✅ Lazy load routes and components
- ✅ Optimize images (use WebP with fallback)
- ✅ Minimize bundle size
- ✅ Use CSS Grid/Flexbox, not absolute positioning
- ✅ Avoid layout thrashing
- ✅ Use `trackBy` with *ngFor for lists

## Common Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Watch mode
npm run watch

# Generate component
ng generate component Components/component-name
```

## Project Goals

1. **Build a professional PR & Events agency website**
2. **Showcase team expertise and services**
3. **Provide seamless user experience on all devices**
4. **Implement modern design with smooth animations**
5. **Ensure fast performance and accessibility**
6. **Support easy maintenance and future enhancements**

## Key Focus Areas

- **User Experience**: Every interaction should feel smooth and intuitive
- **Performance**: Website should load and respond quickly
- **Accessibility**: All users should be able to navigate the site
- **Maintainability**: Code should be clean, organized, and well-documented
- **Scalability**: Architecture should support adding new features easily

## When Creating New Components

1. Create folder: `src/app/Components/component-name/`
2. Create files:
   - `component-name.ts` (logic)
   - `component-name.html` (template)
   - `component-name.css` (styles)
   - `component-name.spec.ts` (tests)
3. Define TypeScript interfaces for data
4. Use proper Angular patterns (signals, RouterLink, etc.)
5. Make responsive with mobile-first approach
6. Add to routes in `app.routes.ts`
7. Update navbar links if it's a main page

## Questions to Ask When Unclear

- "What should the component look like?" (Show wireframe or design)
- "What data does this need?" (Define interfaces)
- "What are the user interactions?" (Click, hover, submit, etc.)
- "What content goes here?" (Text, images, videos, etc.)
- "How should it be laid out?" (Grid, flex, stacked, etc.) 
