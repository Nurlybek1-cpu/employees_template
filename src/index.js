import { createRoot } from "react-dom/client";
import App from "./components/app/app";

import "./index.css";
import React from "react";

// class WhoIAm extends React.Component {
//     constructor(props) {
//         super(props);
//         const { name, surname, link } = this.props;
//         this.state = {
//             name,
//             surname,
//             link,
//             years: 22,
//             text: "+++",
//             position: "",
//         };
//         this.nextYear = this.nextYear.bind(this);
//     }

//     nextYear() {
//         console.log("+++");
//         this.setState(state => ({
//             years: state.years + 1,
//         }));
//     };

//     commitInputChanges = event => {
//         this.setState({
//             position: event.target.value,
//         });
//     };

//     render() {
//         const {name, surname, link, years, text, position} = this.state;

//         return (
//             <div>
//                 <button onClick = {this.nextYear}>{text}</button>
//                 <h1>My name is {name}, surname - {surname}, age - {years}, position - {position}</h1>
//                 <a href={link}>My profile</a>
//                 <form>
//                     <span>
//                         Введите должность
//                     </span>
//                     <input type="text" onChange={this.commitInputChanges} ></input>
//                 </form>
//             </div>
//         );
//     }
// }

const container = document.getElementById("root");
const root = createRoot(container);
// root.render(<WhoIAm name="Ubek" surname="Tok" link="facebook.com"/>);
root.render(<App/>)