import { Button } from "./components/button";
import { Input } from "./components/input/input";

function App() {
  return (
    <main>
      <Button>Проверить кнопку</Button>
      <Button variant="secondary">Проверить кнопку</Button>
      <Button size="regular">Regular</Button>
      <Button size="small">Small</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button disabled>Disabled</Button>
      <Button variant="secondary" disabled>
       Disabled secondary
      </Button>
      <Button variant="outline" disabled>
      Disabled outline
      </Button>
      <Button variant="ghost" disabled>
      Disabled ghost
      </Button>
      <Input label="Value" state="value" defaultValue="Text" />
      <Input label="Focus" state="focus" defaultValue="Text" />
      <Input label="Error" state="error" defaultValue="Text" />
      <Input label="Error Focus" state="errorFocus" defaultValue="Text" />
      <Input label="Disabled" disabled placeholder="Text" />
    </main>
  );
}

export default App;