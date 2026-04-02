
export const PageNavigation = {
    // ── Auth ────────────────────────────────────────────────────────────
    LOGIN: "/login",
    REGISTER: "/register",

    // ── Role-based dashboards ────────────────────────────────────────────
    REGULAR_EMPLOYEE: "/regularEmployee",
    MANAGER: "/manager",
    SENIOR_MANAGER: "/seniorManager",
} as const;

export type AppRoute = (typeof PageNavigation)[keyof typeof PageNavigation];
