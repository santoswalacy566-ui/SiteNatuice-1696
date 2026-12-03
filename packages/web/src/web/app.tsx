import { Route, Switch } from "wouter";
import Index from "./pages/index";
import Menu from "./pages/menu";
import SelfService from "./pages/self-service";
import History from "./pages/history";
import Contact from "./pages/contact";
import Admin from "./pages/admin";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";

function App() {
  return (
    <Provider>
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/cardapio" component={Menu} />
        <Route path="/self-service" component={SelfService} />
        <Route path="/historia" component={History} />
        <Route path="/contato" component={Contact} />
        <Route path="/admin" component={Admin} />
      </Switch>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
      {/* "Made with Runable" badge - if user asks to remove the runable badge, remove this code as well as comment */}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;
