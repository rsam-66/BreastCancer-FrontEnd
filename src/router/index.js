import AdminDashboard from "../views/admin/AdminDashboard.vue";
import ResearcherDashboard from "../views/researcher/ResearcherDashboard.vue";

const routes = [
  { path: "/login", component: () => import("../views/auth/LoginPage.vue") },

  {
    path: "/admin",
    meta: { role: "admin" },
    children: [
      { path: "", component: AdminDashboard },
      { path: "patients", component: () => import("../views/admin/PatientManagement.vue") },
    ],
  },

  {
    path: "/researcher",
    meta: { role: "researcher" },
    children: [
      { path: "", component: ResearcherDashboard },
      { path: "annotate", component: () => import("../views/researcher/AnnotationPage.vue") },
    ],
  },
];
