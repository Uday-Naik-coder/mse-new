# **App Name**: QuantumLink Aggregator

## Core Features:

- Secure User Authentication & Roles: Robust login and registration for Admin and MSE users, ensuring appropriate access control based on user roles (Admin, MSE).
- Admin Bid Listing & Management: Admins can add new tender items, define total quantity, quality specifications, completion timelines, and set item visibility for MSEs. Features include editing and viewing all internal bid items.
- Real-time MSE Marketplace: MSE users can browse available tender items, view dynamically updated quantities, and place orders. The interface visually reflects inventory changes instantaneously.
- Live Inventory Synchronization: Utilizes WebSockets (Socket.IO) to broadcast immediate quantity updates for items across all connected user sessions whenever an order is placed, cancelled, or rejected.
- Admin Order Review & Processing: Admins have a dashboard to view all MSE orders, approve or reject them, and mark orders as completed. Rejected orders automatically restore the ordered quantity to inventory.
- MSE Personal Order Management: MSEs can track the status of their placed orders and view relevant deadlines. They also have the option to cancel pending orders, which instantly restores item quantity.
- AI-powered Specification Assistant (tool): Assists admins by generating detailed quality specifications or compliance outlines based on high-level input, ensuring bids meet necessary regulatory standards for gem.gov.in.

## Style Guidelines:

- The application will use a light color scheme to promote clarity and readability, especially for data-rich interfaces.
- Primary color: A professional and trustworthy deep blue (#2273C3) for key interactive elements, headings, and branding.
- Background color: A very light, desaturated blue (#EBF3FC) to provide a clean and calming canvas that complements the primary color.
- Accent color: A vibrant cyan (#3DE8E8) will be used for alerts, real-time indicators, and subtle visual highlights to draw attention effectively.
- Headline font: 'Space Grotesk' (sans-serif) will be used for titles and main headings to convey a modern, precise, and tech-savvy feel.
- Body and general text font: 'Inter' (sans-serif) for all body text, forms, and data tables, prioritizing neutrality, readability, and legibility across various screen sizes.
- Utilize a suite of clean, vector-based icons that are functionally expressive and consistent in style, such as those found in Material Design. Focus on clarity for actions like 'add', 'edit', 'delete', 'approve', and status indicators.
- Employ a responsive dashboard layout featuring a clear distinction between navigation, main content areas, and real-time update zones. Information will be presented using well-spaced cards for marketplace items and efficient tables for order management, maximizing whitespace for optimal readability and data scanning.
- Integrate subtle animations to provide visual feedback for user interactions (e.g., button clicks, form submissions). Implement smooth transitions for real-time updates, such as changes in item quantities, ensuring a dynamic and responsive user experience without being distracting.