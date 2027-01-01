import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import Header from './components/Header';
import Convert from './containers/Convert';
import currencies from './constants/currencies.json';
import { SettingsContextProvider } from './context';

const codes = new Set(currencies.map((currency) => currency.code));

const PairPage = () => {
  const { from = '', to = '' } = useParams();
  if (!codes.has(from) || !codes.has(to)) return <Navigate to="/" replace />;

  // The key gives each pair a fresh page, which then loads its own rates.
  return <Convert key={`${from}/${to}`} pair={{ from, to }} />;
}

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Convert />} />
    <Route path="/pair/:from/:to" element={<PairPage />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

const App = () => {
  return (
    <SettingsContextProvider>
      <BrowserRouter>
        <Header />
        <main>
          <AppRoutes />
        </main>
      </BrowserRouter>
    </SettingsContextProvider>
  );
}

export default App;
