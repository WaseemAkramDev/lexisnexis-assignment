import { useEffect, useState } from "react";

function EmployeeSearchBar({
  setSearch,
}: {
  setSearch: (query: string) => void;
}) {
  const [inputValue, setinputValue] = useState("");

  useEffect(() => {
    if (inputValue) {
      setSearch(inputValue);
    }
  }, [inputValue]);

  return (
    <input
      type="text"
      value={inputValue}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
        setinputValue(e.target.value)
      }
      className="border border-red-500"
    />
  );
}

export default EmployeeSearchBar;
