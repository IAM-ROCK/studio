# **App Name**: AdWaste AI

## Core Features:

- Secure User Authentication: Allows agencies to sign up and log in securely, supporting multiple users under a single agency account. Powered by Firebase Authentication.
- Amazon Account Integration: Enables agencies to securely connect multiple Amazon Seller Central accounts via Amazon SP-API for data retrieval. This includes storing credentials securely.
- Automated Data Collection: A backend service (Firebase Cloud Functions, Cloud Scheduler) that automatically fetches Amazon PPC campaign and keyword data periodically (daily/hourly) from connected accounts, and stores historical data in Firestore.
- Ad Spend Data Storage: Stores all campaign, ad group, and keyword data, including spend, clicks, orders, sales, and ACOS, in a structured Firestore database with defined collections.
- Rule-Based Waste Detection Engine: An AI-powered engine that analyzes collected PPC data against predefined rules (e.g., high spend with zero orders, high ACOS) to identify wasted ad spend and poor conversion. Generates and stores actionable waste alerts in Firestore.
- Centralized Dashboard Overview: A web interface displaying key aggregated metrics such as Total Ad Spend, Total Ad Sales, Average ACOS, and Estimated Wasted Spend for a quick overview.
- Detailed Wasted Keyword Table: A dashboard component showing afilterable table of identified wasted keywords with details like Keyword, Campaign, Spend, Sales, ACOS, and Recommended Action, allowing agencies to filter by Amazon account, campaign, and date range.

## Style Guidelines:

- Light color scheme, conveying professionalism and clarity suitable for data analytics. Primary UI elements will use a sophisticated, rich blue (#3061C0), symbolizing trust and efficiency. The background will be a very light, almost off-white hue with a hint of blue (#EFF3F6), promoting readability. An accent color, a bright aqua-cyan (#3CC9E4), will be used to highlight calls to action and important data points, creating a vibrant contrast.
- Headline and body text font: 'Inter', a modern sans-serif. Its machined, objective, and neutral aesthetic is ideal for a data-intensive dashboard, ensuring excellent readability and a clean, contemporary feel.
- Utilize a set of clean, minimalist vector icons that clearly represent data concepts, filtering, and alert states (e.g., warning, success). Focus on simplicity and quick recognition to aid user navigation and understanding of insights.
- A highly structured and responsive dashboard layout prioritizing clear data hierarchy. Information is organized for quick scanning, with key overview metrics prominently displayed, followed by detailed, filterable tables. A clear navigation system (e.g., sidebar or top-level bar) will facilitate access to main sections like 'Dashboard,' 'Amazon Accounts,' and 'Waste Alerts.'
- Subtle, non-distracting animations for transitions between dashboard views, data updates, and filter applications. Implement smooth loading states to enhance the perceived responsiveness and sophistication of the application.