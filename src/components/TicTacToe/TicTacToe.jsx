import React, { useRef, useState } from "react";
import circle_icon from "../assets/circle.png";
import cross_icon from "../assets/cross.png";
import "./TicTacToe.css";
let data = ["", "", "", "", "", "", "", "", ""];
const TicTacToe = () => {
  let [count, setCount] = useState(0);
  let [lock, setLock] = useState(false);
  let titleRef = useRef(null);
  let box1Ref = useRef(null);
  let box2Ref = useRef(null);
  let box3Ref = useRef(null);
  let box4Ref = useRef(null);
  let box5Ref = useRef(null);
  let box6Ref = useRef(null);
  let box7Ref = useRef(null);
  let box8Ref = useRef(null);
  let box9Ref = useRef(null);
  let box_array = [
    box1Ref,
    box2Ref,
    box3Ref,
    box4Ref,
    box5Ref,
    box6Ref,
    box7Ref,
    box8Ref,
    box9Ref,
  ];
  const toggle = (e, num) => {
    if (lock) {
      return 0;
    }
    if (count % 2 === 0) {
      e.target.innerHTML = `<img src=${cross_icon}/>`;
      data[num] = "x";
      let tempCount = count + 1;
      setCount(tempCount);
    } else {
      e.target.innerHTML = `<img src=${circle_icon}/>`;
      data[num] = "o";
      let tempCount = count + 1;
      setCount(tempCount);
    }
    checkWin();
  };
  const checkWin = () => {
    if (data[0] === data[1] && data[1] === data[2] && data[2] !== "") {
      won(data[0]);
    } else if (data[3] === data[4] && data[4] === data[5] && data[5] !== "") {
      won(data[3]);
    } else if (data[6] === data[7] && data[7] === data[8] && data[8] !== "") {
      won(data[6]);
    } else if (data[0] === data[3] && data[3] === data[6] && data[6] !== "") {
      won(data[0]);
    } else if (data[1] === data[4] && data[4] === data[7] && data[7] !== "") {
      won(data[1]);
    } else if (data[2] === data[5] && data[5] === data[8] && data[8] !== "") {
      won(data[2]);
    } else if (data[0] === data[4] && data[4] === data[8] && data[8] !== "") {
      won(data[0]);
    } else if (data[2] === data[4] && data[4] === data[6] && data[6] !== "") {
      won(data[2]);
    }
  };
  const won = (winner) => {
    setLock(true);
    if (winner === "x") {
      titleRef.current.innerHTML = `Congratulations: <img src=${cross_icon}/> Wins`;
    } else {
      titleRef.current.innerHTML = `Congratulations: <img src=${circle_icon}/> Wins`;
    }
  };
  const reset = () => {
    setLock(false);
    data = ["", "", "", "", "", "", "", "", ""];
    titleRef.current.innerHTML = "Tic Tac Toe Game In <span> React </span>";
    box_array.map((e) => {
      e.current.innerHTML = "";
    });
  };
  return (
    <div className="container">
      <h1 className="title" ref={titleRef}>
        Tic Tac Toe Game In <span> React </span>
      </h1>
      <div className="board">
        <div className="row1">
          <div
            className="boxes"
            ref={box1Ref}
            onClick={(e) => {
              toggle(e, 0);
            }}
          ></div>
          <div
            ref={box2Ref}
            className="boxes"
            onClick={(e) => {
              toggle(e, 1);
            }}
          ></div>
          <div
            ref={box3Ref}
            className="boxes"
            onClick={(e) => {
              toggle(e, 2);
            }}
          ></div>
        </div>
        <div className="row2">
          <div
            ref={box4Ref}
            className="boxes"
            onClick={(e) => {
              toggle(e, 3);
            }}
          ></div>
          <div
            ref={box5Ref}
            className="boxes"
            onClick={(e) => {
              toggle(e, 4);
            }}
          ></div>
          <div
            ref={box6Ref}
            className="boxes"
            onClick={(e) => {
              toggle(e, 5);
            }}
          ></div>
        </div>
        <div className="row3">
          <div
            ref={box7Ref}
            className="boxes"
            onClick={(e) => {
              toggle(e, 6);
            }}
          ></div>
          <div
            ref={box8Ref}
            className="boxes"
            onClick={(e) => {
              toggle(e, 7);
            }}
          ></div>
          <div
            ref={box9Ref}
            className="boxes"
            onClick={(e) => {
              toggle(e, 8);
            }}
          ></div>
        </div>
      </div>
      <button
        className="reset"
        onClick={() => {
          reset();
        }}
      >
        Reset
      </button>
    </div>
  );
};
export default TicTacToe;
