import BrandingHeader from './components/branding/BrandingHeader';

function App() {
  return (
    <div className="app">
      <BrandingHeader
        companyName="Acme Cloud"
        logoUrl=""
        primaryColor="#0f766e"
        subtitle="Multi-Tenant Operations Portal"
      />
    </div>
  );
}

export default App;

