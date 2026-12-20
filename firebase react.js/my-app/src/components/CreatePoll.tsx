
import "./CreatePoll.css";
import { useState } from "react";
import type { ChangeEvent } from "react";
import { db } from "../firebase";
import { push, ref } from "firebase/database";

type Option = {
  id: number;
  value: string;
};

const CreatePoll = () => {
  const [options, setOptions] = useState<Option[]>([]);
  const [pollTitle, setPollTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const addOptionsHandler = () => {
    setOptions((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        value: "",
      },
    ]);
  };

  const onInputChange = (
    e: ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const value = e.target.value;

    setOptions((prev) =>
      prev.map((option, i) =>
        i === index ? { ...option, value } : option
      )
    );
  };

  const removeOptions = (index: number) => {
    setOptions((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  const submitPoll = async () => {
    console.log("Submit button clicked");

    if (loading) return;

    if (!pollTitle.trim()) {
      alert("Please enter poll title");
      return;
    }

    const validOptions = options.filter(
      (option) => option.value.trim() !== ""
    );

    if (validOptions.length < 2) {
      alert("Please enter at least 2 options");
      return;
    }

    setLoading(true);

    try {
      const pollData = {
        title: pollTitle.trim(),
        options: validOptions.map((option) => ({
          value: option.value.trim(),
          vote: 0,
        })),
        createdAt: Date.now(),
      };

      const newPollRef = await push(
        ref(db, "polls"),
        pollData
      );

      console.log("Poll Saved:", newPollRef.key);

      alert("Poll created successfully!");

      setPollTitle("");
      setOptions([]);

    } catch (error) {
      console.error("Firebase Error:", error);
      alert("Poll save nahi hua. Firebase rules check karein.");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-poll">

      <h2>Create Your Poll</h2>

      <input
        type="text"
        placeholder="Enter Poll Title"
        value={pollTitle}
        onChange={(e) => setPollTitle(e.target.value)}
      />

      <div className="polling-options-container">

        <button
          type="button"
          onClick={addOptionsHandler}
        >
          Add Options
        </button>

        <div className="polling-options">

          {options.map((option, index) => (
            <div
              className="polling-options-field"
              key={option.id}
            >
              <input
                type="text"
                placeholder={`Option ${index + 1}`}
                value={option.value}
                onChange={(e) =>
                  onInputChange(e, index)
                }
              />

              <button
                type="button"
                className="remove-btn"
                onClick={() => removeOptions(index)}
              >
                Remove
              </button>
            </div>
          ))}

        </div>
      </div>

      <button
        type="button"
        className="submit-btn"
        disabled={loading}
        onClick={submitPoll}
      >
        {loading ? "Saving Poll..." : "Submit Poll"}
      </button>

    </div>
  );
};

export default CreatePoll;
