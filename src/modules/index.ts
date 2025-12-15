import { lazy } from "react";
export { Header } from "./header";
export { Footer } from "./footer";

export const HomePage = lazy(() =>
    import('./home').then((module) => ({
        default: module.HomePage,
    })),
);

export const AboutPage = lazy(() =>
    import('./about').then((module) => ({
        default: module.AboutPage,
    })),
);

export const ProjectsPage = lazy(() =>
    import('./projects').then((module) => ({
        default: module.ProjectsPage,
    })),
);

export const ProjectDetailsPage = lazy(() =>
    import('./projectDetails').then((module) => ({
        default: module.ProjectDetailsPage,
    })),
);

export const NewsPage = lazy(() =>
    import('./news').then((module) => ({
        default: module.NewsPage,
    })),
);

export const NewsDetailsPage = lazy(() =>
    import('./newDetails').then((module) => ({
        default: module.NewsDetailsPage,
    })),
);

export const ReportsPage = lazy(() =>
    import('./reports').then((module) => ({
        default: module.ReportsPage,
    })),
);

export const GalleryPage = lazy(() =>
    import('./gallery').then((module) => ({
        default: module.GalleryPage,
    })),
);

export const GalleryDetailsPage = lazy(() =>
    import('./galleryDetails').then((module) => ({
        default: module.GalleryDetailsPage,
    })),
);

export const NotFoundPage = lazy(() =>
    import('./notFound').then((module) => ({
        default: module.NotFoundPage,
    })),
);






