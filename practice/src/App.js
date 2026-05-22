const Appliance = (props) => {
  return React.createElement("div", {}, [
    React.createElement("h2", {}, props.name),
    React.createElement("p", {}, props.description),
  ]);
};

const App = () => {
  const text1 = "Engineer Chefs";
  return React.createElement("div", {}, [
    React.createElement("h1", {}, text1),
    React.createElement("p", {}, "Shop our kitchen"),
    React.createElement(Appliance, {
      name: "Cast Iron pan",
      description: "A staple",
    }),
    React.createElement(Appliance, {
      name: "Nonstick pan",
      description: "for the everday essentials",
    }),
    React.createElement(Appliance, {
      name: "Garlic press",
      description: "What you didn't know you needed",
    }),
  ]);
};

const container = document.getElementById("root");
const root = ReactDOM.createRoot(container);
root.render(React.createElement(App));
