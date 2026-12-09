import BrandingHeader from './components/branding/BrandingHeader';
import LoginForm from './components/auth/LoginForm';

function App() {
  return (
    <div className="app">
      <BrandingHeader
        companyName="Acme Cloud"
        logoUrl=""
        primaryColor="#0f766e"
        subtitle="Multi-Tenant Operations Portal"
      />
      <main className="app__main">
        <LoginForm />
      </main>
    </div>
  );
}

export default App;
