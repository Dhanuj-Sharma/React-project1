import Card from "./Components/Card";

function App() {
  return (
    <div className="parent">
      <Card
        user="Aditya Rana"
        age={21}
        img="https://images.unsplash.com/photo-1795460115288-029becd0e7ac?q=80&w=386&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
      />
      <Card
        user="Sahil"
        age={23}
        img="https://images.unsplash.com/photo-1793791885384-33bebad80b66?q=80&w=425&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
      />
      <Card
        user="Himanshu"
        age={21}
        img="https://images.unsplash.com/photo-1794434342256-59f9f171d7eb?q=80&w=875&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
      />
      <Card
        user="Dhanuj Sharma"
        age={21}
        img="https://images.unsplash.com/photo-1791394813016-141e8cd46345?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDE%3D"
      />
    </div>
  );
}

export default App;
