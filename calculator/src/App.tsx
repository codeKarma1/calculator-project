import { useState } from "react";
import "./App.css";

function App() {
  const [value, setValue] = useState("");

  return (
    <div className="container">
      <div className="calculator">
        <form action="">
          <div className="display">
            <input type="text" value={value} readOnly />
          </div>

          <div>
            <input type="button" value="AC" onClick={() => setValue("")} />
            <input
              type="button"
              value="DE"
              onClick={() => setValue(value.slice(0, -1))}
            />
            <input
              type="button"
              value="."
              onClick={(e: React.MouseEvent<HTMLInputElement>) =>
                setValue(value + e.currentTarget.value)
              }
            />
            <input
              type="button"
              value="/"
              onClick={(e: React.MouseEvent<HTMLInputElement>) =>
                setValue(value + e.currentTarget.value)
              }
            />
          </div>

          <div>
            <input
              type="button"
              value="7"
              onClick={(e: React.MouseEvent<HTMLInputElement>) =>
                setValue(value + e.currentTarget.value)
              }
            />
            <input
              type="button"
              value="8"
              onClick={(e: React.MouseEvent<HTMLInputElement>) =>
                setValue(value + e.currentTarget.value)
              }
            />
            <input
              type="button"
              value="9"
              onClick={(e: React.MouseEvent<HTMLInputElement>) =>
                setValue(value + e.currentTarget.value)
              }
            />
            <input
              type="button"
              value="*"
              onClick={(e: React.MouseEvent<HTMLInputElement>) =>
                setValue(value + e.currentTarget.value)
              }
            />
          </div>

          <div>
            <input
              type="button"
              value="4"
              onClick={(e: React.MouseEvent<HTMLInputElement>) =>
                setValue(value + e.currentTarget.value)
              }
            />
            <input
              type="button"
              value="5"
              onClick={(e: React.MouseEvent<HTMLInputElement>) =>
                setValue(value + e.currentTarget.value)
              }
            />
            <input
              type="button"
              value="6"
              onClick={(e: React.MouseEvent<HTMLInputElement>) =>
                setValue(value + e.currentTarget.value)
              }
            />
            <input
              type="button"
              value="+"
              onClick={(e: React.MouseEvent<HTMLInputElement>) =>
                setValue(value + e.currentTarget.value)
              }
            />
          </div>

          <div>
            <input
              type="button"
              value="1"
              onClick={(e: React.MouseEvent<HTMLInputElement>) =>
                setValue(value + e.currentTarget.value)
              }
            />
            <input
              type="button"
              value="2"
              onClick={(e: React.MouseEvent<HTMLInputElement>) =>
                setValue(value + e.currentTarget.value)
              }
            />
            <input
              type="button"
              value="3"
              onClick={(e: React.MouseEvent<HTMLInputElement>) =>
                setValue(value + e.currentTarget.value)
              }
            />
            <input
              type="button"
              value="-"
              onClick={(e: React.MouseEvent<HTMLInputElement>) =>
                setValue(value + e.currentTarget.value)
              }
            />
          </div>

          <div>
            <input
              type="button"
              value="00"
              onClick={(e: React.MouseEvent<HTMLInputElement>) =>
                setValue(value + e.currentTarget.value)
              }
            />
            <input
              type="button"
              value="0"
              onClick={(e: React.MouseEvent<HTMLInputElement>) =>
                setValue(value + e.currentTarget.value)
              }
            />
            <input
              type="button"
              value="="
              className="equal"
              onClick={() => {
                try {
                  // eslint-disable-next-line no-eval
                  setValue(eval(value).toString());
                } catch {
                  setValue("Error");
                }
              }}
            />
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
