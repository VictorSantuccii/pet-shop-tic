import { AgendamentoDetalhePage } from "@/pages/AgendamentoDetalhePage";
import { CadastroPage } from "@/pages/CadastroPage";
import { ConsultasPage } from "@/pages/ConsultasPage";
import { HomePage } from "@/pages/HomePage";
import { LoginPage } from "@/pages/LoginPage";
import { MeusPetsPage } from "@/pages/MeusPetsPage";
import { NaoEncontradaPage } from "@/pages/NaoEncontradaPage";
import { ServicosPage } from "@/pages/ServicosPage";
import { Layout } from "@/components/layout/Layout";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { GoogleCpfPage } from "@/pages/GoogleCpfPage";
import { Route, Routes } from "react-router-dom";

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/servicos" element={<ProtectedRoute><ServicosPage /></ProtectedRoute>} />
        <Route path="/consultas" element={<ProtectedRoute><ConsultasPage /></ProtectedRoute>} />
        <Route path="/meus-pets" element={<ProtectedRoute><MeusPetsPage /></ProtectedRoute>} />
        <Route path="/meu-perfil" element={<ProtectedRoute><MeusPetsPage /></ProtectedRoute>} />
        <Route path="/agendamentos/:id" element={<ProtectedRoute><AgendamentoDetalhePage /></ProtectedRoute>} />
        <Route path="*" element={<NaoEncontradaPage />} />
      </Route>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/cadastro" element={<CadastroPage />} />
      <Route path="/cadastro/google/cpf" element={<GoogleCpfPage />} />
    </Routes>
  );
}
