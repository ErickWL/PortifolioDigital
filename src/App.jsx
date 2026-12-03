import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Topbar from "./Components/Topbar";
import Sidebar from "./Components/Sidebar";
import PageNav from "./Components/PageNav";
import TerminalCat from "./Components/TerminalCat";

import Sobre from "./Pages/Sobre";
import Perfil from "./Pages/Perfil";
import Aulas from "./Pages/Aulas";
import Atividades from "./Pages/Atividades";
import Projetos from "./Pages/Projetos";
import Eventos from "./Pages/Eventos";
import Equipe from "./Pages/Equipe";
import Contato from "./Pages/Contato";

import { FILES } from "./data/files";

function fileName(path) {
  return FILES.find((file) => file.path === path)?.name;
}

function App() {
  return (
    <BrowserRouter>
      <div className="pf-root">

        <Topbar />

        <div className="pf-body">

          <Sidebar />

          <main className="pf-content">
            <Routes>
              <Route path="/" element={<Navigate to="/sobre" replace />} />

              <Route
                path="/sobre"
                element={
                  <TerminalCat key="/sobre" command={fileName("/sobre")}>
                    <Sobre />
                  </TerminalCat>
                }
              />

              <Route
                path="/perfil"
                element={
                  <TerminalCat key="/perfil" command={fileName("/perfil")}>
                    <Perfil />
                  </TerminalCat>
                }
              />

              <Route path="/aulas" element={<Aulas />} />

              <Route
                path="/projetos"
                element={
                  <TerminalCat key="/projetos" command={fileName("/projetos")}>
                    <Projetos />
                  </TerminalCat>
                }
              />

              <Route
                path="/eventos"
                element={
                  <TerminalCat key="/eventos" command={fileName("/eventos")}>
                    <Eventos />
                  </TerminalCat>
                }
              />

              <Route
                path="/equipe"
                element={
                  <TerminalCat key="/equipe" command={fileName("/equipe")}>
                    <Equipe />
                  </TerminalCat>
                }
              />

              <Route
                path="/contato"
                element={
                  <TerminalCat key="/contato" command={fileName("/contato")}>
                    <Contato />
                  </TerminalCat>
                }
              />

              <Route path="/atividades" element={<Atividades />} />
              <Route path="/atividades/:id" element={<Atividades />} />

              <Route path="*" element={<Navigate to="/sobre" replace />} />
            </Routes>

            <PageNav />
          </main>

        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;