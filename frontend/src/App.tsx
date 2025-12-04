import RouterApp from "./Router/RouterApp";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <RouterApp />
    </AuthProvider>
  );
}

export default App;
