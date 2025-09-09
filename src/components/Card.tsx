interface CardBodyProps{
        title: string;
        text?: string;
}

export function CardBody(props: CardBodyProps){
  //destroctory
    const {title, text} = props;
  return (
    <>
      <h5 className="card-title">{title}</h5>
      <p className="card-text">{text}</p>
      {/* <a href="#" className="btn btn-primary">Go somewhere</a> */}
    </>
  );
}

// // Card.tsx
// function Card() {
//   return (
//     <div
//       className="card"
//       style={{
//         width: "350px",
//       }}
//     >
//       <div className="card-body">
//         <CardBody />
//       </div>
//     </div>
//   );
// }

// export default Card;

// // CardBody.tsx
// export function CardBody() {
//   return (
//     <>
//       <h5 className="card-title">Card title</h5>
//       <p className="card-text">
//         dentro del card body
//       </p>
//     </>
//   );
// }