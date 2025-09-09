import { CardBody } from "./Card";

interface Props{
    body: string;
}

function Card(props: Props) {
    const {body}= props;
  return (
    <div
      className="card"
      style={{
        width: "350px",
      }}
    >
      <div className="card-body">
        <CardBody title={'hola mundo'} text={"estamos dentro del car body"} />
      </div>
    </div>
  );
}

export default Card;

// si uso "export default nombreconst al llamarla en import va sin llaves ejem: import NuevoTexto from "./components/CardBody";"
//pero si exporto solo la funcion debo usar llaves al llamrlo ejem: import {NuevoTexto from} "./components/CardBody";