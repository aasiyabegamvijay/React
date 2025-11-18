import Card from "./card";
import cake from '../src/img/Cake.png'
import cake1 from '../src/img/cake1.jpg'
import cake2 from '../src/img/cake2.jpg'
import Counter from "./Counter"
import UseState from "./UseState"
import ConditionalRendering from "./ConditionalRendering";




function App(props) {
  return (
    <>
    <div className="main-card">
      <Card img={cake} title="Crave and Crunch" text="Delicious Treat – Cakes are sweet desserts made from flour, sugar, eggs, and flavorings." />
      <Card img={cake1} title="Crave and Crunch" text="Every slice tells a sweet story, perfect for celebrations." />
      <Card img={cake2} title="Crave and Crunch" text="Happiness is homemade — and it tastes like cake!" />
    </div>
<Counter/>
<UseState/>
<ConditionalRendering/>
    </>
  );
}
export default App;


