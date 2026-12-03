import { useState, useEffect } from "react";

const TYPE_SPEED = 35; // ms por caractere

function TerminalCat({ command, children }) {
  const [typed, setTyped] = useState("");
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const fullCommand = `cat ${command}`;

    let charCount = 0;

    const intervalId = setInterval(() => {
      charCount += 1;
      setTyped(fullCommand.slice(0, charCount));

      if (charCount >= fullCommand.length) {
        clearInterval(intervalId);
        setRevealed(true);
      }
    }, TYPE_SPEED);

    return () => clearInterval(intervalId);
  }, [command]);

  return (
    <>
      <div className="term-line">
        {typed}
        {!revealed && <span className="term-cursor" />}
      </div>

      <div className={"term-body" + (revealed ? " term-body-visible" : "")}>
        {children}
      </div>
    </>
  );
}

export default TerminalCat;