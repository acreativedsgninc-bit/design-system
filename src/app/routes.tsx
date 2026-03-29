import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { PlaceholderPage } from "./components/PlaceholderPage";
import { ColorAliasPage } from "./pages/ColorAliasPage";
import { GetStartedPage } from "./pages/GetStartedPage";
import { NewsPage } from "./pages/NewsPage";
import { HomePage } from "./pages/HomePage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/home",
    element: <HomePage />,
  },
  {
    path: "/get-started",
    element: <Layout><GetStartedPage /></Layout>,
    errorElement: <Layout><PlaceholderPage title="Page Not Found" description="The page you're looking for doesn't exist." /></Layout>,
  },
  {
    path: "/news",
    element: <NewsPage />,
  },
  {
    path: "/tokens",
    element: <Layout><PlaceholderPage title="Tokens" description="Design tokens are the visual design atoms of the design system." /></Layout>,
  },
  {
    path: "/accessibility",
    element: <Layout><PlaceholderPage title="Accessibility" description="Guidelines and standards for creating accessible experiences." /></Layout>,
  },
  {
    path: "/content",
    element: <Layout><PlaceholderPage title="Content" description="Content guidelines and best practices for writing UI text." /></Layout>,
  },
  {
    path: "/spacing",
    element: <Layout><PlaceholderPage title="Spacing" description="Spacing scale and layout guidelines." /></Layout>,
  },
  {
    path: "/grid",
    element: <Layout><PlaceholderPage title="Grid" description="Grid system for consistent layouts." /></Layout>,
  },
  {
    path: "/color",
    element: <Layout><ColorAliasPage /></Layout>,
  },
  {
    path: "/color/alias",
    element: <Layout><ColorAliasPage /></Layout>,
  },
  {
    path: "/typography",
    element: <Layout><PlaceholderPage title="Typography" description="Type scale, fonts, and text styling guidelines." /></Layout>,
  },
  {
    path: "/iconography",
    element: <Layout><PlaceholderPage title="Iconography" description="Guidelines for using icons throughout the design system." /></Layout>,
  },
  {
    path: "/illustrations",
    element: <Layout><PlaceholderPage title="Illustrations" description="Standards for illustrations and visual assets." /></Layout>,
  },
  {
    path: "/logos",
    element: <Layout><PlaceholderPage title="Logos" description="Logo usage guidelines and asset downloads." /></Layout>,
  },
  {
    path: "/elevation",
    element: <Layout><PlaceholderPage title="Elevation" description="Shadows and depth guidelines for the design system." /></Layout>,
  },
  {
    path: "/border",
    element: <Layout><PlaceholderPage title="Border" description="Border styles and usage patterns." /></Layout>,
  },
  {
    path: "/radius",
    element: <Layout><PlaceholderPage title="Radius" description="Border radius standards and guidelines." /></Layout>,
  },
  // Components - Messaging
  {
    path: "/components/banner",
    element: <Layout><PlaceholderPage title="Banner" description="Banners display important messages at the top of the screen." /></Layout>,
  },
  {
    path: "/components/flag",
    element: <Layout><PlaceholderPage title="Flag" description="Flags are used to display brief notifications." /></Layout>,
  },
  {
    path: "/components/inline-message",
    element: <Layout><PlaceholderPage title="Inline message" description="Inline messages display contextual information." /></Layout>,
  },
  {
    path: "/components/modal-dialog",
    element: <Layout><PlaceholderPage title="Modal dialog" description="Modals display content that requires user interaction." /></Layout>,
  },
  {
    path: "/components/spotlight",
    element: <Layout><PlaceholderPage title="Spotlight" description="Spotlight highlights specific UI elements." /></Layout>,
  },
  {
    path: "/components/onboarding-spotlight",
    element: <Layout><PlaceholderPage title="Onboarding (spotlight)" description="Onboarding spotlight guides users through features." /></Layout>,
  },
  {
    path: "/components/section-message",
    element: <Layout><PlaceholderPage title="Section message" description="Section messages provide feedback within a section." /></Layout>,
  },
  // Components - Navigation
  {
    path: "/components/atlassian-navigation",
    element: <Layout><PlaceholderPage title="Navigation" description="Primary navigation component for Atlassian products." /></Layout>,
  },
  {
    path: "/components/breadcrumbs",
    element: <Layout><PlaceholderPage title="Breadcrumbs" description="Breadcrumbs help users understand their location." /></Layout>,
  },
  {
    path: "/components/link",
    element: <Layout><PlaceholderPage title="Link" description="Links navigate users to different pages or sections." /></Layout>,
  },
  {
    path: "/components/menu",
    element: <Layout><PlaceholderPage title="Menu" description="Menus display a list of actions or options." /></Layout>,
  },
  {
    path: "/components/navigation-system",
    element: <Layout><PlaceholderPage title="Navigation" description="Comprehensive navigation system guidelines." /></Layout>,
  },
  {
    path: "/components/pagination",
    element: <Layout><PlaceholderPage title="Pagination" description="Pagination helps users navigate through pages of content." /></Layout>,
  },
  {
    path: "/components/side-navigation",
    element: <Layout><PlaceholderPage title="Side navigation" description="Sidebar navigation for hierarchical content." /></Layout>,
  },
  {
    path: "/components/tabs",
    element: <Layout><PlaceholderPage title="Tabs" description="Tabs organize content into separate views." /></Layout>,
  },
  // Components - Overlays and layering
  {
    path: "/components/blanket",
    element: <Layout><PlaceholderPage title="Blanket" description="Blankets obscure content behind overlays." /></Layout>,
  },
  {
    path: "/components/drawer",
    element: <Layout><PlaceholderPage title="Drawer" description="Drawers display contextual content from the side." /></Layout>,
  },
  {
    path: "/components/inline-dialog",
    element: <Layout><PlaceholderPage title="Inline dialog" description="Inline dialogs provide contextual information." /></Layout>,
  },
  {
    path: "/components/popup",
    element: <Layout><PlaceholderPage title="Popup" description="Popups display content above other elements." /></Layout>,
  },
  {
    path: "/components/tooltip",
    element: <Layout><PlaceholderPage title="Tooltip" description="Tooltips provide helpful information on hover." /></Layout>,
  },
  // Components - Forms and input
  {
    path: "/components/button",
    element: <Layout><PlaceholderPage title="Button" description="Buttons trigger actions and events." /></Layout>,
  },
  {
    path: "/components/checkbox",
    element: <Layout><PlaceholderPage title="Checkbox" description="Checkboxes allow users to select multiple options." /></Layout>,
  },
  {
    path: "/components/form",
    element: <Layout><PlaceholderPage title="Form" description="Forms collect and validate user input." /></Layout>,
  },
  {
    path: "/components/radio",
    element: <Layout><PlaceholderPage title="Radio" description="Radio buttons let users select a single option." /></Layout>,
  },
  {
    path: "/components/select",
    element: <Layout><PlaceholderPage title="Select" description="Select menus let users choose from a list." /></Layout>,
  },
  {
    path: "/components/text-field",
    element: <Layout><PlaceholderPage title="Text field" description="Text fields let users input text." /></Layout>,
  },
  // Components - Images and icons
  {
    path: "/components/avatar",
    element: <Layout><PlaceholderPage title="Avatar" description="Avatars represent users or entities." /></Layout>,
  },
  {
    path: "/components/icon",
    element: <Layout><PlaceholderPage title="Icon" description="Icons provide visual representations of actions." /></Layout>,
  },
  {
    path: "/components/image",
    element: <Layout><PlaceholderPage title="Image" description="Images display visual content." /></Layout>,
  },
  // Components - Layout and structure
  {
    path: "/components/layout-grid",
    element: <Layout><PlaceholderPage title="Layout grid" description="Layout grid provides structure for page layouts." /></Layout>,
  },
  {
    path: "/components/page",
    element: <Layout><PlaceholderPage title="Page" description="Page component for consistent page structure." /></Layout>,
  },
  {
    path: "/components/page-header",
    element: <Layout><PlaceholderPage title="Page header" description="Page header displays page title and actions." /></Layout>,
  },
  {
    path: "/components/page-layout",
    element: <Layout><PlaceholderPage title="Page layout" description="Page layout organizes page content." /></Layout>,
  },
  // Components - Loading
  {
    path: "/components/progress-bar",
    element: <Layout><PlaceholderPage title="Progress bar" description="Progress bar shows linear progress." /></Layout>,
  },
  {
    path: "/components/skeleton",
    element: <Layout><PlaceholderPage title="Skeleton" description="Skeleton provides loading placeholders." /></Layout>,
  },
  {
    path: "/components/spinner",
    element: <Layout><PlaceholderPage title="Spinner" description="Spinner indicates loading state." /></Layout>,
  },
  // Components - Primitives
  {
    path: "/components/primitives-overview",
    element: <Layout><PlaceholderPage title="Overview" description="Overview of primitive components." /></Layout>,
  },
  {
    path: "/components/box",
    element: <Layout><PlaceholderPage title="Box" description="Box is a primitive layout component." /></Layout>,
  },
  {
    path: "/components/inline",
    element: <Layout><PlaceholderPage title="Inline" description="Inline arranges elements horizontally." /></Layout>,
  },
  {
    path: "/components/stack",
    element: <Layout><PlaceholderPage title="Stack" description="Stack arranges elements vertically." /></Layout>,
  },
  {
    path: "/components/flex",
    element: <Layout><PlaceholderPage title="Flex" description="Flex provides flexible box layout." /></Layout>,
  },
  {
    path: "/components/grid",
    element: <Layout><PlaceholderPage title="Grid" description="Grid creates grid-based layouts." /></Layout>,
  },
  {
    path: "/components/bleed",
    element: <Layout><PlaceholderPage title="Bleed" description="Bleed extends content beyond boundaries." /></Layout>,
  },
  {
    path: "/components/xcss",
    element: <Layout><PlaceholderPage title="XCSS" description="XCSS provides type-safe styling." /></Layout>,
  },
  {
    path: "/components/responsive",
    element: <Layout><PlaceholderPage title="Responsive" description="Responsive design utilities and patterns." /></Layout>,
  },
  {
    path: "/components/text",
    element: <Layout><PlaceholderPage title="Text" description="Text component for typography." /></Layout>,
  },
  {
    path: "/components/metric-text",
    element: <Layout><PlaceholderPage title="MetricText" description="MetricText displays numerical data." /></Layout>,
  },
  {
    path: "/components/pressable",
    element: <Layout><PlaceholderPage title="Pressable" description="Pressable provides touch interactions." /></Layout>,
  },
  {
    path: "/components/anchor",
    element: <Layout><PlaceholderPage title="Anchor" description="Anchor creates accessible links." /></Layout>,
  },
  {
    path: "/components/focusable",
    element: <Layout><PlaceholderPage title="Focusable" description="Focusable manages keyboard focus." /></Layout>,
  },
  // Components - Status indicators
  {
    path: "/components/badge",
    element: <Layout><PlaceholderPage title="Badge" description="Badges display counts or status." /></Layout>,
  },
  {
    path: "/components/empty-state",
    element: <Layout><PlaceholderPage title="Empty state" description="Empty states guide users when there's no content." /></Layout>,
  },
  {
    path: "/components/lozenge",
    element: <Layout><PlaceholderPage title="Lozenge" description="Lozenges display status or categories." /></Layout>,
  },
  {
    path: "/components/progress-indicator",
    element: <Layout><PlaceholderPage title="Progress indicator" description="Progress indicators show task completion." /></Layout>,
  },
  {
    path: "/components/progress-tracker",
    element: <Layout><PlaceholderPage title="Progress tracker" description="Progress trackers show multi-step progress." /></Layout>,
  },
  {
    path: "/components/tag",
    element: <Layout><PlaceholderPage title="Tag" description="Tags categorize and label content." /></Layout>,
  },
  {
    path: "/components/tag-group",
    element: <Layout><PlaceholderPage title="Tag group" description="Tag groups manage collections of tags." /></Layout>,
  },
  // Components - Text and data display
  {
    path: "/components/code",
    element: <Layout><PlaceholderPage title="Code" description="Code displays formatted code snippets." /></Layout>,
  },
  {
    path: "/components/dynamic-table",
    element: <Layout><PlaceholderPage title="Dynamic table" description="Dynamic tables display sortable data." /></Layout>,
  },
  {
    path: "/components/heading",
    element: <Layout><PlaceholderPage title="Heading" description="Headings structure content hierarchy." /></Layout>,
  },
  {
    path: "/components/inline-edit",
    element: <Layout><PlaceholderPage title="Inline edit" description="Inline edit allows in-place editing." /></Layout>,
  },
  {
    path: "/components/table",
    element: <Layout><PlaceholderPage title="Table" description="Tables organize data in rows and columns." /></Layout>,
  },
  {
    path: "/components/table-tree",
    element: <Layout><PlaceholderPage title="Table tree" description="Table tree displays hierarchical data." /></Layout>,
  },
  {
    path: "/components/visually-hidden",
    element: <Layout><PlaceholderPage title="Visually hidden" description="Visually hidden content for screen readers." /></Layout>,
  },
]);