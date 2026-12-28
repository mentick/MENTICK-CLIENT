import { createBrowserRouter, Navigate } from "react-router";
import { MainLayout } from "../layouts/main-layout";
import { SignInPage } from "../../pages/sign-in/page";
import { NotFoundPage } from "../../pages/not-found/page";
import { ROUTE_PATH } from "../../shared/config/route-path";

export const router = createBrowserRouter([
  {
    path: ROUTE_PATH.ROOT,
    element: <Navigate to={ROUTE_PATH.SIGN_IN} />,
  },
  {
    path: ROUTE_PATH.SIGN_IN,
    Component: SignInPage,
  },
  {
    // 공통 사이드바를 사용하는 페이지들을 동일한 레이아웃으로 관리
    Component: MainLayout,
    hydrateFallbackElement: <p>로딩 중...</p>,
    children: [
      {
        path: ROUTE_PATH.NOTES,
        lazy: async () => {
          const { NotesPage } = await import("../../pages/notes/page");
          return { Component: NotesPage };
        },
      },
      {
        path: ROUTE_PATH.RECORDING,
        lazy: async () => {
          const { RecordingPage } = await import("../../pages/recording/page");
          return { Component: RecordingPage };
        },
      },
      {
        path: ROUTE_PATH.NOTE_DETAIL,
        lazy: async () => {
          const { NoteDetailPage } =
            await import("../../pages/note-detail/page");
          return { Component: NoteDetailPage };
        },
      },
      {
        path: ROUTE_PATH.SETTINGS,
        lazy: async () => {
          const { SettingsPage } = await import("../../pages/settings/page");
          return { Component: SettingsPage };
        },
      },
    ],
  },
  {
    path: ROUTE_PATH.NOT_FOUND,
    Component: NotFoundPage,
  },
]);
