import React from "react";
function Welcome (props){
  return <h1>Welcome ,{props.name}!</h1>
}
function App(){
  return (
    <div>
      <Welcome name="Deepak"/>
      <Welcome name="Pavan"/>

    </div>
  );
}
export default App;