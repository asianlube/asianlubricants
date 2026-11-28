# Asianlubricant

# PROJECT: ASIAN LUBRICANTS COMPANY PVT. LTD.
## Integrated Corporate Website, Dealer Management, Customer Portal & Enterprise Business Management System

### 1. PROJECT OBJECTIVE

Develop a premium, enterprise-grade, fully responsive web application for **Asian Lubricants Company Pvt. Ltd.**, a lubricant manufacturing, packaging, marketing and distribution company based in Dhulabari, Jhapa, Nepal.

The company's flagship lubricant brand is **ENOL Lubricants**, with the tagline:

**"Innovation. We Trust."**

The application must combine:

1. A professional corporate website.
2. Product catalogue and product information management.
3. Dealer and distributor management portal.
4. Customer registration and customer portal.
5. Institutional and B2B sales management.
6. Order management and distribution management.
7. Manufacturing and inventory management.
8. Financial and business reporting.
9. Investor relations and investment information portal.
10. A centralized super-admin control panel.

The objective is to digitize the complete business ecosystem, improve operational transparency, strengthen nationwide distribution, increase product sales, simplify dealer operations, and establish a scalable technology foundation for future expansion.

This must be a functional business application, not merely a UI prototype or static website.

---

# 2. BUSINESS PROFILE AND REFERENCE INFORMATION

Use the following company information as the initial business configuration.

**Company:** Asian Lubricants Company Pvt. Ltd.

**Brand:** ENOL Lubricants

**Tagline:** Innovation. We Trust.

**Location:** Dhulabari, Jhapa, Nepal.

**Established:** 27 May 2015 (13 Jestha 2072).

**Business nature:**
- Lubricant manufacturing.
- Oil blending and packaging.
- Industrial lubricant distribution.
- Automotive lubricant distribution.
- Grease manufacturing.
- Specialized functional fluids.
- Bitumen trading.
- Transformer oil manufacturing and distribution.

**Manufacturing capacity:**
- Oil blending: 1,800,000 litres annually.
- Grease manufacturing: 600,000 kg annually.

**Distribution network:** Seven regional distributor hubs.

**Product portfolio:** 25+ SKUs across six primary product categories.

**Manufacturing facility:** Company-owned industrial property at Dhulabari, Jhapa.

The platform should support future manufacturing facilities, additional warehouses, regional branches, and international distribution.

Important: Treat the investor presentation as the initial source of company information. All financial, legal, investment, production, and shareholder information must be editable and subject to management verification. Do not automatically publish unverified financial or investment claims.

---

# 3. APPLICATION ARCHITECTURE

Develop the application using a modular, scalable, secure architecture.

### Recommended technology stack

Frontend:
- React.
- TypeScript.
- Vite.
- Tailwind CSS.
- shadcn/ui.
- Lucide icons.
- Reusable component architecture.

Backend:
- Supabase.
- PostgreSQL relational database.
- Supabase Authentication.
- Supabase Storage.
- Supabase Edge Functions.
- Row Level Security (RLS).
- Realtime subscriptions where necessary.

Infrastructure:
- Lovable Cloud or connected Supabase infrastructure.
- GitHub integration for version control.
- Environment-based configuration.
- Production-ready deployment.
- Automated database migrations.
- Error monitoring and application logging.

Use a modular domain-driven architecture, separating the following business modules:

1. Corporate Website.
2. Authentication and Identity.
3. Product Management.
4. Dealer and Distribution Management.
5. Customer Relationship Management.
6. Sales and Order Management.
7. Inventory and Warehouse.
8. Manufacturing and Production.
9. Procurement and Suppliers.
10. Finance and Accounting.
11. Logistics and Delivery.
12. Investor Relations.
13. Reporting and Analytics.
14. Notifications and Communication.
15. Administration and Security.

All modules must share a properly normalized relational database and communicate through well-defined service interfaces.

Do not create isolated dashboards with disconnected sample data.

---

# 4. CORPORATE WEBSITE

Develop a premium, modern corporate website inspired by international lubricant manufacturers and industrial companies.

The visual presentation should reflect the ENOL identity and the company's manufacturing capabilities.

### Website navigation

- Home
- About Us
- Our Products
- Product Categories
- Manufacturing
- Quality Assurance
- Dealer Network
- Institutional Solutions
- Business Opportunities
- Investor Relations
- News & Updates
- Contact Us
- Dealer Login
- Customer Login

### Homepage

Create a visually impressive homepage containing:

**A. Hero Section**
- ENOL Lubricants branding.
- Tagline: Innovation. We Trust.
- Professional industrial manufacturing imagery.
- Product showcase.
- Manufacturing facility imagery.
- Clear calls to action:
  - Explore Products.
  - Become a Dealer.
  - Request a Business Quotation.
  - Contact Our Team.

**B. Company Introduction**
Introduce Asian Lubricants Company as a Nepal-based manufacturer and distributor of automotive and industrial lubricants.

**C. Business Statistics**
Display dynamic statistics:
- Years of operations.
- Annual oil blending capacity.
- Annual grease manufacturing capacity.
- Number of distributor hubs.
- Product categories.
- Total products.

All statistics must be editable from the admin dashboard.

**D. Product Categories**
Display six primary product families with product images and category navigation.

**E. Manufacturing Capabilities**
Show:
- Oil blending.
- Grease manufacturing.
- Packaging.
- Quality testing.
- Warehouse facilities.
- Production expansion capabilities.

**F. Nationwide Distribution Network**
Display an interactive map of Nepal showing the seven existing distributor locations.

Initial distributor locations:

1. Dhangadhi: Yougdeep Trade & Distributors.
2. Butwal: Raman Auto Traders.
3. Bardibas: Dibya Darshan Enterprise.
4. Jhapa: Mangal Trade Concern.
5. Dang: Shuvalaxmi Suppliers.
6. Narayanghat: Shubhashree Trading.
7. Biratnagar: Padhmashree Enterprises.

Allow administrators to add new distributors, edit locations, and manage regional territories.

**G. Institutional Business Solutions**
Dedicated sections for:
- Hydropower.
- Cement factories.
- Steel industries.
- Construction companies.
- Transport fleets.
- Logistics operators.
- Manufacturing industries.
- Road contractors.
- Government and institutional procurement.

**H. Business Enquiry**
Provide quotation request forms and lead generation functionality.

**I. Footer**
Include company information, address, contact details, social media links, important pages, and legal policies.

---

# 5. PRODUCT MANAGEMENT AND CATALOGUE

Create a comprehensive product management system.

The initial product catalogue must follow the investor presentation.

### Product Category 1: Engine Oil
Products:
- Turbo Power.
- Ultra Tech.
- Trac-Tech.
- Field Marshal.
- Petro Boost.

Pack sizes: 1L–200L.

### Product Category 2: Two-Wheeler and Three-Wheeler Oil
Products:
- City Prime.
- Synth Plus.
- City Max.
- City Smart.
- Super 4T.
- Supreme 4T.
- Tempo Oil.

Pack sizes: 0.8L–2L.

### Product Category 3: Hydraulic Oil
Products:
- Hydro Power.
- Hydro Oil 32/68.
- Universal 68.

Pack sizes: 1L–200L.

### Product Category 4: Gear Oil
Products:
- Hi-Tech.
- Gear Protect.
- Gear Max.
- Dexron II/III.
- UTTO.

Pack sizes: 1L–200L.

### Product Category 5: Brake Fluid and Coolant
Products:
- Brake Fluid DOT-3.
- Brake Fluid DOT-4.
- Shocker Oil.
- Coolant.

Pack sizes: 180ml–1L.

### Product Category 6: Grease
Products:
- Run Grease.
- Life Grease.
- Prime Grease.
- Boost Grease.
- Smart Grease.

Pack sizes: 200g–180kg.

### Additional business categories

Add configurable categories for:
- Transformer Oil.
- Industrial Oils.
- Bitumen.
- Specialized Industrial Fluids.

These categories should support their respective manufacturing or trading workflows.

### Product data fields

Every product must have:

- Product ID.
- Product name.
- Product code/SKU.
- Brand.
- Category.
- Product description.
- Product image.
- Product specifications.
- Viscosity grade.
- API classification.
- JASO classification where applicable.
- Applicable technical standards.
- Available packaging sizes.
- Barcode.
- Batch number.
- Manufacturing date.
- Expiry or recommended shelf-life information where applicable.
- Dealer price.
- Suggested retail price.
- Wholesale price.
- GST/VAT configuration.
- Availability status.
- Featured product status.
- Technical datasheet.
- Safety Data Sheet (SDS).
- Product gallery.

Do not invent certifications or technical specifications. Administrators must be able to upload verified product documentation.

### Product functionality

- Product search.
- Category filters.
- Product comparison.
- Product specification view.
- Downloadable technical documents.
- Enquiry and quotation requests.
- Dealer-specific pricing.
- Related products.
- Available packaging selection.

All products must be manageable through the admin dashboard without requiring code changes.

---

# 6. USER ROLES AND PERMISSION MANAGEMENT

Build a centralized role-based access control system.

The following roles are mandatory.

### ROLE 1: SUPER ADMIN

The Super Admin has complete control over the platform.

Features:

- Global dashboard.
- Manage all users.
- Create and manage administrator accounts.
- Create dealer and distributor accounts.
- Approve dealer applications.
- Suspend or reactivate accounts.
- Manage products and categories.
- Manage prices and discounts.
- Manage orders.
- Manage inventory.
- Manage warehouses.
- Manage manufacturing information.
- Manage customers.
- Manage institutional clients.
- Manage suppliers.
- Manage sales teams.
- Manage distributor territories.
- Manage financial records.
- Manage investor information.
- Manage website content.
- Manage banners and announcements.
- Manage enquiries.
- Manage reports.
- Manage notifications.
- Manage system settings.
- Manage access permissions.
- View complete audit logs.

Provide a configurable permission system so the Super Admin can assign restricted access to other company administrators.

### ROLE 2: ADMIN / COMPANY STAFF

Create a separate staff management module.

Support different staff designations:

- Managing Director.
- General Manager.
- Sales Manager.
- Finance Manager.
- Production Manager.
- Warehouse Manager.
- Procurement Officer.
- Marketing Manager.
- Customer Support.
- Regional Sales Officer.

Each employee should receive permissions based on assigned responsibilities.

For example:
- Sales staff can manage leads and sales orders.
- Warehouse staff can manage stock and dispatch.
- Finance staff can manage invoices and payment records.
- Production staff can manage production batches and consumption.
- Marketing staff can manage campaigns and website content.

Sensitive financial and shareholder information must only be available to explicitly authorized personnel.

### ROLE 3: DEALER / DISTRIBUTOR DASHBOARD

Create a professional dealer portal with individual login credentials.

Each dealer must have access only to their own business records and permitted regional information.

**Dealer Dashboard:**

Display:
- Total orders.
- Pending orders.
- Approved orders.
- Dispatched orders.
- Delivered orders.
- Outstanding payments.
- Available credit limit.
- Total purchases.
- Monthly sales.
- Available stock.
- Sales performance.
- Commission or incentive summary, where applicable.

**Dealer Features:**

1. Dealer profile management.
2. Business registration details.
3. Authorized territory information.
4. Product catalogue.
5. Dealer-specific pricing.
6. Product availability.
7. Place new orders.
8. Create bulk orders.
9. Repeat previous orders.
10. Shopping cart.
11. Order history.
12. Order tracking.
13. Download invoices.
14. Download purchase statements.
15. Payment submission.
16. Payment history.
17. Credit limit information.
18. Outstanding balance.
19. Promotional offers.
20. Marketing material downloads.
21. Sales targets.
22. Sales incentive tracking.
23. Product complaints.
24. Return and replacement requests.
25. Support tickets.
26. Company announcements.
27. Notifications.

**Dealer Order Workflow:**

Dealer selects products → Selects packaging and quantities → System calculates dealer-specific pricing → Dealer submits order → Admin/Sales Manager reviews → Order approved or rejected → Stock reserved → Warehouse processes order → Dispatch generated → Dealer receives tracking information → Delivery confirmed → Invoice finalized → Payment reconciliation.

Every status change must be synchronized across the admin and dealer dashboards.

### ROLE 4: CUSTOMER DASHBOARD

Create a simple and mobile-friendly customer portal.

Customers can register using:
- Full name.
- Mobile number.
- Email.
- Address.
- Province.
- District.
- Municipality.
- Optional business details.

Features:

- Browse products.
- View product specifications.
- Find nearby authorized dealers.
- Submit product enquiries.
- Request quotations.
- Place orders where direct sales are enabled.
- Track orders.
- View order history.
- Download invoices.
- Submit feedback.
- Register product complaints.
- Request product support.
- Receive product announcements.
- Contact customer support.

Allow guest browsing without registration.

Provide optional OTP-based mobile verification.

### ROLE 5: INSTITUTIONAL / B2B CUSTOMER

Create a separate business buyer account type for large organizations.

Target customers:
- Hydropower projects.
- Cement factories.
- Steel industries.
- Manufacturing companies.
- Construction companies.
- Transport fleets.
- Logistics businesses.
- Government institutions.
- Road contractors.

Features:

- Organization registration.
- PAN/VAT details.
- Contact person management.
- Bulk quotation requests.
- RFQ submission.
- Tender enquiry management.
- Contract pricing.
- Recurring supply agreements.
- Purchase order upload.
- Credit terms, subject to approval.
- Multiple delivery locations.
- Invoice management.
- Payment history.
- Dedicated sales representative.
- Annual purchase reporting.

Institutional orders should be processed through a quotation and approval workflow instead of ordinary retail checkout.

### ROLE 6: INVESTOR / SHAREHOLDER

Create a restricted investor relations portal.

Features:
- Company profile.
- Corporate milestones.
- Verified shareholder information.
- Approved investor presentations.
- Company announcements.
- Approved financial reports.
- Board and governance updates.
- Investment enquiry submission.
- Secure document access.

Investor registration and document access must be controlled by management.

Do not implement public share trading, automated share allotment, investment collection, or promises of returns.

Any investment-related functionality must remain subject to applicable Nepalese company, securities, and regulatory requirements.

---

# 7. DEALER NETWORK AND DISTRIBUTION MANAGEMENT

Develop a comprehensive distribution management system.

The company must be able to manage all regional distributors, sub-dealers, retailers, and authorized sales channels.

Features:

- Distributor registration.
- Dealer onboarding.
- Dealer verification.
- Dealer approval.
- Regional territory allocation.
- Distributor hierarchy.
- Sub-dealer mapping.
- Dealer agreements.
- Dealer-specific price lists.
- Sales target allocation.
- Monthly purchase targets.
- Regional sales tracking.
- Distributor performance reports.
- Dealer outstanding balances.
- Credit management.
- Incentive management.
- Dealer suspension and reactivation.

### Geographic distribution

Integrate a map-based dealer locator.

Show:
- Dealer name.
- Business address.
- Contact details.
- Location.
- Authorized status.
- Products supplied.
- Operating region.

Provide territory-based filters and regional performance dashboards.

Prevent duplicate territory assignments unless specifically authorized by an administrator.

---

# 8. ORDER MANAGEMENT SYSTEM

Build a centralized order management engine.

Order sources:
- Dealer portal.
- Customer portal.
- Institutional portal.
- Admin-created orders.
- Sales representative orders.

### Order statuses

- Draft.
- Submitted.
- Under Review.
- Quotation Issued.
- Approved.
- Rejected.
- Payment Pending.
- Payment Confirmed.
- Stock Reserved.
- Processing.
- Ready for Dispatch.
- Dispatched.
- Partially Delivered.
- Delivered.
- Completed.
- Cancelled.
- Returned.

### Order capabilities

- Unique order ID.
- Customer information.
- Dealer information.
- Product details.
- Packaging sizes.
- Quantity.
- Pricing.
- Discounts.
- VAT.
- Delivery charge.
- Total amount.
- Payment terms.
- Delivery address.
- Internal remarks.
- Order documents.
- Status history.

Support partial delivery, backorders, order amendments, returns, and cancellations with proper authorization.

Generate professional PDF quotations, purchase orders, delivery challans, and invoices.

All order totals must be calculated securely on the backend, never trusted from frontend inputs.

---

# 9. INVENTORY AND WAREHOUSE MANAGEMENT

Create an enterprise-grade inventory management module.

Support multiple warehouses and stock locations.

### Inventory features

- Raw material inventory.
- Base oil inventory.
- Additive inventory.
- Packaging material inventory.
- Finished goods inventory.
- Grease inventory.
- Bitumen trading inventory.
- Transformer oil inventory.
- Reserved inventory.
- Damaged inventory.
- Returned inventory.

### Stock operations

- Goods received.
- Stock transfer.
- Stock adjustment.
- Stock reservation.
- Production consumption.
- Finished goods receipt.
- Sales dispatch.
- Sales return.
- Damage and wastage.
- Physical stock verification.

### Batch and traceability management

Each finished product batch must contain:

- Batch number.
- Product ID.
- Manufacturing date.
- Production quantity.
- Raw material references.
- Quality inspection status.
- Warehouse location.
- Available quantity.
- Dispatch history.

Use FIFO or FEFO where appropriate for the relevant products and their verified shelf-life requirements.

### Automated stock alerts

- Minimum stock alert.
- Reorder alert.
- Overstock alert.
- Slow-moving inventory.
- Expiry alert where applicable.
- Batch quality hold.
- Stock discrepancy alert.

Never allow negative inventory through ordinary transactions.

All stock movements must be recorded in an immutable transaction ledger with user, time, quantity, source, and destination.

---

# 10. MANUFACTURING AND PRODUCTION MANAGEMENT

Develop a manufacturing management module suitable for a lubricant blending and grease production facility.

### Production planning

- Production schedules.
- Product-wise production targets.
- Daily production planning.
- Raw material availability.
- Production capacity utilization.
- Machine availability.
- Batch scheduling.

### Bill of Materials (BOM)

Allow administrators to define product-specific recipes and material consumption.

BOM data must be private and restricted to authorized personnel.

### Production workflow

Production order created → BOM validated → Raw materials reserved → Production started → Batch processing → Quality inspection → Approved finished goods → Warehouse receipt → Available for sale.

### Production records

Record:
- Production order.
- Product.
- Batch number.
- Planned quantity.
- Actual output.
- Raw material consumption.
- Wastage.
- Production duration.
- Machine/operator.
- Quality results.
- Approval status.

### Quality control

Implement configurable quality inspection checkpoints.

Allow authorized quality staff to record:
- Viscosity.
- Appearance.
- Density.
- Other applicable laboratory tests.
- Batch conformity.
- Test results.
- Approver.
- Supporting laboratory documents.

Do not assume identical quality parameters across all products.

Products failing quality inspection must automatically enter a quality-hold status and must not be available for dispatch.

---

# 11. PROCUREMENT AND SUPPLIER MANAGEMENT

Create a complete procurement module.

Features:
- Supplier registration.
- Supplier verification.
- Supplier categories.
- Raw material requests.
- Purchase requisitions.
- Purchase orders.
- Goods received notes.
- Supplier invoices.
- Payment records.
- Supplier outstanding balance.
- Supplier performance.
- Procurement history.
- Purchase approvals.

Support approval hierarchies and purchase limits.

Procurement records must be connected with inventory, finance, and production modules.

---

# 12. FINANCE AND ACCOUNTING MANAGEMENT

Create a finance dashboard with role-restricted access.

Core features:
- Sales revenue.
- Purchase expenses.
- Accounts receivable.
- Accounts payable.
- Dealer outstanding balances.
- Customer outstanding balances.
- Supplier payments.
- Bank and cash transactions.
- Payment reconciliation.
- VAT reporting.
- Credit notes.
- Debit notes.
- Profit and loss.
- Cash flow.
- Financial summaries.

Support:
- NPR as the default currency.
- Multi-currency capability for future expansion.
- Configurable VAT and tax rules.
- Fiscal-year-based reporting.
- Nepali calendar display where required.

### Financial reporting

- Daily sales.
- Monthly sales.
- Annual sales.
- Product-wise revenue.
- Dealer-wise revenue.
- Region-wise revenue.
- Customer-wise sales.
- Gross margin.
- Receivables aging.
- Payables aging.
- Inventory valuation.

Integrate with external accounting systems through APIs in the future.

Do not claim the application is compliant with statutory accounting or tax filing requirements until properly configured and reviewed by qualified professionals.

---

# 13. CRM AND SALES FORCE MANAGEMENT

Develop a centralized CRM.

Features:
- Lead registration.
- Lead source.
- Customer segmentation.
- Sales pipeline.
- Sales representative assignment.
- Follow-up scheduling.
- Call records.
- Meeting records.
- Quotation tracking.
- Lead conversion.
- Lost opportunity reasons.
- Sales target tracking.

### Target market segmentation

Create configurable customer segments:

1. Automotive workshops.
2. Motorcycle service centers.
3. Retail lubricant shops.
4. Transport fleets.
5. Hydropower projects.
6. Cement industries.
7. Steel industries.
8. Construction companies.
9. Logistics operators.
10. Government procurement.
11. Industrial manufacturing.
12. Road contractors.

### Sales team dashboard

- Assigned leads.
- New enquiries.
- Follow-ups due.
- Quotations issued.
- Orders converted.
- Revenue generated.
- Target achievement.
- Regional performance.

---

# 14. LOGISTICS AND DELIVERY MANAGEMENT

Create a logistics management module.

Features:
- Dispatch planning.
- Delivery challan generation.
- Vehicle registration.
- Driver assignment.
- Transporter management.
- Delivery route.
- Shipment status.
- Delivery confirmation.
- Proof of delivery.
- Partial delivery.
- Freight charges.
- Delivery history.

Provide delivery tracking for dealers and institutional customers.

Allow third-party logistics integration in future.

---

# 15. INVESTOR RELATIONS AND CORPORATE INFORMATION

Build an investor relations section based on the investor presentation.

Include:
- Company profile.
- Corporate history.
- Registration milestones.
- Manufacturing facility.
- Product portfolio.
- Production capacity.
- Distributor network.
- Historical financial performance.
- Growth strategy.
- Business expansion plans.
- Corporate governance.
- Investor presentations.
- Investment enquiries.

The following information should initially be available as configurable management data:

**Corporate milestones**
- Company registration: 27 May 2015.
- VAT registration: 28 May 2015.
- Income tax registration: 28 May 2015.
- Department of Industry registration: 31 December 2015.
- Trademark registration: 18 November 2021.

**Investment information**

The investor presentation discusses:
- A NPR 30 crore investment requirement.
- A planned NPR 70 crore capital structure.
- An investment utilization plan.
- Expansion into bitumen and transformer oil.
- Working capital and infrastructure.
- Existing and proposed promoter participation.

All investment figures and shareholder percentages must be stored as versioned records, with approval and publication controls.

The presentation contains different share structures and financial figures in different sections. Therefore, do not hardcode these figures as definitive legal or financial records. Allow management to verify and approve the correct version before publication.

---

# 16. WEBSITE CMS AND MARKETING MANAGEMENT

The company must be able to manage the website without developer assistance.

Create a CMS dashboard with:

- Homepage banner management.
- Slider management.
- Product gallery.
- Company profile editing.
- News and announcements.
- Blog publishing.
- SEO metadata.
- Product landing pages.
- Promotional campaigns.
- Dealer announcements.
- Downloads and documents.
- Image and video library.
- Contact information.
- Social media links.

Provide SEO-friendly URLs and metadata.

Allow scheduled publishing and draft previews.

---

# 17. NOTIFICATION AND COMMUNICATION SYSTEM

Implement centralized notifications.

Notification channels:
- In-app notifications.
- Email notifications.
- SMS integration capability.
- WhatsApp Business API integration capability.

Notifications should be event-driven.

Examples:

Dealer:
- Order submitted.
- Order approved.
- Order dispatched.
- Payment due.
- Credit limit reached.
- New promotion.
- Company announcement.

Customer:
- Registration confirmation.
- Order confirmation.
- Delivery updates.
- Invoice availability.
- Support ticket updates.

Admin:
- New dealer application.
- New institutional enquiry.
- New order.
- Low stock.
- Payment received.
- Overdue payment.
- Quality rejection.
- Pending approvals.

Create notification preferences for individual users.

---

# 18. ANALYTICS AND MANAGEMENT DASHBOARD

Build an executive dashboard for the company's management.

Display:

### Business performance
- Total revenue.
- Monthly revenue.
- Sales growth.
- Order volume.
- Average order value.
- Outstanding receivables.
- Gross margin.

### Distribution performance
- Active distributors.
- New dealers.
- Regional sales.
- Dealer-wise performance.
- Territory coverage.

### Product performance
- Best-selling products.
- Slow-moving products.
- Category-wise sales.
- Product margins.
- Stock availability.

### Manufacturing performance
- Oil blending capacity utilization.
- Grease manufacturing utilization.
- Production output.
- Production efficiency.
- Raw material consumption.
- Quality rejection rate.

### Sales performance
- Lead conversion.
- Sales representative performance.
- Institutional enquiries.
- Quotation conversion.
- Sales target achievement.

Provide:
- Date filters.
- Fiscal year filters.
- Region filters.
- Product filters.
- Dealer filters.
- Export to Excel, CSV, and PDF.

Charts and KPI cards must use actual database records, not hardcoded sample statistics.

---

# 19. DATABASE ARCHITECTURE AND RELATIONSHIPS

Design a normalized PostgreSQL database.

Create separate logical tables for:

**Identity and access**
- profiles
- roles
- permissions
- role_permissions
- user_roles
- user_sessions
- audit_logs

**Company and organization**
- company_settings
- branches
- departments
- employees
- territories
- warehouses

**Products**
- product_categories
- brands
- products
- product_variants
- packaging_sizes
- product_specifications
- product_documents
- product_prices

**Dealers and customers**
- dealers
- dealer_documents
- dealer_territories
- customers
- customer_addresses
- institutional_accounts
- institutional_contacts
- dealer_relationships

**Sales and orders**
- leads
- quotations
- quotation_items
- orders
- order_items
- order_status_history
- sales_targets
- sales_assignments

**Inventory**
- inventory_balances
- stock_movements
- stock_reservations
- batches
- warehouse_locations
- stock_adjustments
- goods_receipts
- delivery_challans

**Manufacturing**
- raw_materials
- bills_of_materials
- bom_items
- production_orders
- production_batches
- production_consumption
- quality_inspections
- quality_results

**Procurement**
- suppliers
- purchase_requisitions
- purchase_orders
- purchase_order_items
- supplier_invoices
- goods_received_notes

**Finance**
- invoices
- invoice_items
- payments
- payment_allocations
- credit_notes
- debit_notes
- accounts_receivable
- accounts_payable
- financial_transactions

**Logistics**
- vehicles
- drivers
- transporters
- dispatches
- deliveries
- proof_of_delivery

**Investor relations**
- shareholders
- shareholding_records
- investor_documents
- investor_enquiries
- corporate_milestones
- financial_reports

**Communication**
- notifications
- notification_preferences
- support_tickets
- ticket_messages
- announcements
- website_pages
- website_banners
- media_assets

Establish proper primary keys, foreign keys, unique constraints, indexes, timestamps, and referential integrity.

Use UUID identifiers.

Use decimal/numeric types for financial amounts and quantities, never floating-point values for financial calculations.

Implement soft deletion where appropriate and preserve financial, stock, and audit records.

---

# 20. CRITICAL ROLE-BASED SYNCHRONIZATION

This is one of the most important requirements.

All dashboards must work from the same source of truth.

Example:

When an administrator adds a new product:

1. Product is saved in the central database.
2. Product appears on the public website if published.
3. Product becomes available in the dealer catalogue if enabled.
4. Product becomes visible to customers if published.
5. Product becomes available in the admin order system.
6. Inventory availability is displayed according to stock permissions.
7. Product analytics become available.

When an administrator changes the dealer price:

1. New pricing is saved with an effective date.
2. Applicable dealer dashboards receive updated prices.
3. New quotations and orders use the applicable price version.
4. Existing approved orders retain their original agreed price.
5. Pricing changes are recorded in the audit log.

When a dealer submits an order:

1. Order appears in the admin dashboard.
2. Sales staff receive notification.
3. Approval workflow starts.
4. Inventory reservation is created after approval.
5. Warehouse receives the fulfilment task.
6. Dealer receives status notifications.
7. Dispatch updates become visible to the dealer.
8. Invoice and outstanding balances are updated.
9. Sales analytics are refreshed.

When payment is received:

1. Finance records the payment.
2. Payment is allocated to the relevant invoice.
3. Dealer outstanding balance is updated.
4. Admin dashboard reflects the collection.
5. Dealer dashboard reflects the updated balance.
6. An auditable payment record is created.

When production is completed:

1. Production output is recorded.
2. Quality inspection is completed.
3. Approved batches are received into inventory.
4. Available stock is recalculated.
5. Dealer and customer availability is updated.

All critical business events must be handled through secure backend operations and database transactions.

Use real-time updates where useful, but do not rely on browser refresh or frontend-only state for business synchronization.

Prevent duplicate orders, duplicate payments, and duplicate inventory movements through idempotency and transaction controls.

---

# 21. SECURITY AND DATA PROTECTION

Security must be designed into the system from the beginning.

Mandatory requirements:

- Role-based access control.
- PostgreSQL Row Level Security.
- Server-side permission validation.
- Secure authentication.
- Email verification.
- Optional OTP authentication.
- Strong password policies.
- Secure session handling.
- Rate limiting.
- Input validation.
- Output sanitization.
- SQL injection protection.
- XSS protection.
- CSRF protection where applicable.
- Secure file uploads.
- Private document storage.
- Signed URLs for sensitive documents.
- Audit logging.
- Database backup strategy.
- Environment variable protection.
- API secret protection.
- Restricted administrator access.

Never expose Supabase service-role keys or privileged credentials in frontend code.

Never trust frontend-calculated prices, order totals, stock quantities, permissions, or financial values.

Implement strict RLS policies for dealers and customers so one account cannot access another account's private data.

Create separate policies for public website content, authenticated users, dealers, staff, and administrators.

Protect investor documents and confidential manufacturing information from unauthorized access.

---

# 22. USER EXPERIENCE AND DESIGN SYSTEM

Create a premium corporate design consistent with the ENOL brand.

### Visual direction

Use the corporate identity visible in the investor presentation:

- Primary blue.
- Deep navy.
- ENOL orange.
- White.
- Light grey.

Suggested palette:
- Primary blue: #3568A8.
- Deep navy: #102C4B.
- ENOL orange: #F47721.
- White: #FFFFFF.
- Light background: #F4F7FB.

Use these as starting points and adapt the final colors to the original ENOL logo.

### Design characteristics

- Premium industrial aesthetic.
- Modern corporate typography.
- Clean navigation.
- Professional product cards.
- High-quality manufacturing imagery.
- Consistent iconography.
- Structured dashboards.
- Clear information hierarchy.
- Subtle animations.
- Accessible contrast.
- Responsive layouts.

### Dashboard design

Admin dashboard:
- Professional enterprise sidebar.
- Top navigation.
- KPI cards.
- Analytics charts.
- Data tables.
- Global search.
- Notifications.
- User profile.

Dealer dashboard:
- Simplified business interface.
- Quick order placement.
- Sales summaries.
- Outstanding balances.
- Product availability.
- Order tracking.

Customer dashboard:
- Mobile-first.
- Simple navigation.
- Product discovery.
- Enquiry management.
- Order tracking.

All interfaces must work on desktop, tablets, and mobile devices.

---

# 23. SEARCH, FILTERS AND DATA EXPORT

Implement a global search system.

Search across:
- Products.
- Dealers.
- Customers.
- Orders.
- Invoices.
- Quotations.
- Suppliers.
- Inventory.
- Institutional accounts.

Provide filters, sorting, pagination, and saved views where appropriate.

Support PDF, CSV, and Excel exports based on user permissions.

---

# 24. INTEGRATIONS AND FUTURE EXPANSION

Prepare the application for future integrations.

Potential integrations:

- Google Maps for dealer locations.
- WhatsApp Business API.
- SMS gateway.
- Email service.
- Payment gateways operating in Nepal.
- Accounting software.
- ERP integration.
- Barcode and QR code scanning.
- Logistics and transport APIs.
- Business intelligence platforms.

Do not build fake integrations.

Where credentials or external services are unavailable, provide a clearly defined integration interface and mark the integration as pending configuration.

---

# 25. IMPORTANT BUSINESS RULES

Implement the following controls:

1. Dealers cannot change centrally managed product prices.
2. Dealers can only view their assigned price lists.
3. Dealers cannot access other dealers' private orders.
4. Customers cannot view confidential dealer pricing.
5. Orders require authorized approval according to configurable business rules.
6. Credit-based orders must pass credit-limit validation.
7. Stock must be reserved before fulfilment.
8. Dispatch quantities cannot exceed authorized order quantities.
9. Payments must be reconciled with invoices.
10. Production batches must pass quality approval before becoming sellable.
11. Returned products must pass inspection before returning to available stock.
12. All sensitive changes must be recorded in audit logs.
13. Shareholder records must be accessible only to authorized personnel.
14. Website content must not automatically expose confidential business information.
15. Financial and investment figures must have management approval before publication.

---

# 26. DEVELOPMENT PHASES

Develop the application in controlled phases while maintaining a unified architecture.

### PHASE 1: FOUNDATION AND CORPORATE WEBSITE

- Design system.
- Database setup.
- Authentication.
- Role management.
- Corporate website.
- Product catalogue.
- CMS.
- Contact and enquiry forms.

### PHASE 2: DEALER AND CUSTOMER PORTALS

- Dealer registration.
- Dealer approval.
- Dealer dashboard.
- Customer registration.
- Customer dashboard.
- Product enquiry.
- Dealer locator.
- Notifications.

### PHASE 3: SALES AND DISTRIBUTION

- Order management.
- Quotations.
- Pricing.
- Dealer management.
- Regional management.
- Sales CRM.
- Institutional buyer portal.

### PHASE 4: INVENTORY AND MANUFACTURING

- Warehouse management.
- Inventory.
- Batch tracking.
- Production planning.
- BOM.
- Quality management.
- Procurement.

### PHASE 5: FINANCE AND LOGISTICS

- Invoices.
- Payment management.
- Receivables.
- Payables.
- Delivery management.
- Financial reports.
- Reconciliation.

### PHASE 6: INVESTOR RELATIONS AND ANALYTICS

- Investor portal.
- Corporate reports.
- Shareholder records.
- Management analytics.
- Business intelligence.
- Advanced reporting.

Build each phase on the same database and architecture. Do not rebuild the application separately for each phase.

---

# 27. TESTING AND ACCEPTANCE CRITERIA

Before considering the application complete, verify:

**Authentication**
- Users can register and log in.
- Password recovery works.
- Unauthorized users cannot access restricted dashboards.

**Role permissions**
- Admin has authorized global access.
- Dealers can access only their permitted records.
- Customers cannot access dealer or admin data.
- Staff permissions are enforced server-side.

**Product management**
- Admin can create and update products.
- Published products appear on the website.
- Dealer-specific pricing works correctly.

**Orders**
- Dealers can submit orders.
- Admin can approve or reject orders.
- Inventory reservations are accurate.
- Order status changes synchronize.
- Invoices are generated correctly.

**Inventory**
- Stock receipts update inventory.
- Dispatches reduce inventory.
- Production receipts increase finished stock.
- Negative stock is prevented.
- Batch traceability works.

**Finance**
- Payment allocation works.
- Outstanding balances update correctly.
- Financial reports reconcile with underlying transactions.

**Website**
- All public pages work.
- Enquiry forms submit successfully.
- Mobile responsiveness is verified.
- CMS updates are reflected correctly.

**Security**
- RLS policies are tested.
- Cross-account data access is blocked.
- Sensitive files remain private.
- API credentials are not exposed.

Use realistic test accounts for Super Admin, Sales Manager, Warehouse Manager, Dealer, Customer, and Institutional Buyer.

Do not use production financial data for testing.

---

# 28. FINAL DEVELOPMENT INSTRUCTIONS TO LOVABLE

Treat this project as a complete enterprise business management ecosystem for Asian Lubricants Company Pvt. Ltd.

The final application must have:

1. A fully functional corporate website.
2. A fully functional Super Admin dashboard.
3. A fully functional company staff dashboard.
4. A fully functional Dealer/Distributor dashboard.
5. A fully functional Customer dashboard.
6. An Institutional B2B portal.
7. An Investor Relations portal.
8. A unified product catalogue.
9. A centralized order management system.
10. Connected inventory and manufacturing systems.
11. Integrated finance and reporting.
12. Unified authentication and permissions.
13. Real-time business data synchronization.
14. Secure database architecture.
15. Production-ready responsive interfaces.

### Strict implementation instructions

- Do not create static mockup dashboards.
- Do not use hardcoded values for business transactions.
- Do not use disconnected sample datasets.
- Do not implement nonfunctional buttons.
- Do not leave forms without backend persistence.
- Do not duplicate business records across dashboards.
- Do not bypass database permissions.
- Do not compromise existing functionality when adding modules.
- Do not publish confidential company information.
- Do not fabricate product certifications, financial results, or investor claims.

Use reusable components and consistent business logic.

Every module must have complete create, read, update, and delete operations where appropriate, with proper approval controls and audit history.

Create the database schema and security policies before building dependent business workflows.

After each development phase, test all dependencies with actual database records.

Maintain a clear separation between public website data, private operational records, and confidential corporate information.

**FINAL GOAL:**

Deliver a world-class digital platform that transforms Asian Lubricants Company from a traditional manufacturing and distribution business into a digitally managed, scalable, nationwide lubricant manufacturing and distribution enterprise, with ENOL Lubricants as its flagship brand.

The entire platform must operate as one connected ecosystem, where the public website, management, employees, distributors, dealers, customers, institutional buyers, and investors interact through their respective secure interfaces and a centralized business database.

**Company tagline: Innovation. We Trust.**

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://asianlubricant.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/5e21c998-2e93-4fcc-8295-2f1f415f7218).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
