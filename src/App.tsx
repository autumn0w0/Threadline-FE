import { Navigate, Route, Routes } from "react-router";
import { Nav } from "@/components/Nav";
import ClosetPage from "@/pages/closet/list";
import AddItemPage from "@/pages/closet/add";
import ItemPage from "@/pages/closet/item";
import OutfitsPage from "@/pages/outfits";
import MatchPage from "@/pages/match";
import ChatPage from "@/pages/chat";
import MePage from "@/pages/me";

export function App() {
  return (
    <>
      <main className="mx-auto max-w-xl px-4 pb-28 pt-5">
        <Routes>
          <Route path="/" element={<Navigate to="/closet" replace />} />
          <Route path="/closet" element={<ClosetPage />} />
          <Route path="/closet/add" element={<AddItemPage />} />
          <Route path="/closet/:id" element={<ItemPage />} />
          <Route path="/outfits" element={<OutfitsPage />} />
          <Route path="/match" element={<MatchPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/me" element={<MePage />} />
          <Route path="*" element={<Navigate to="/closet" replace />} />
        </Routes>
      </main>
      <Nav />
    </>
  );
}
