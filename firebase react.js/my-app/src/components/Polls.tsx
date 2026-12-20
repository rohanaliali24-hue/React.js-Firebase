
import { onValue, ref } from "firebase/database";
import { useEffect, useState } from "react";
import { db } from "../firebase";

type PollOption = {
  value: string;
  vote: number;
};

type Poll = {
  id: string;
  title: string;
  options: PollOption[];
};

const Polls = () => {
  const [polls, setPolls] = useState<Poll[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const pollsRef = ref(db, "polls");

    const unsubscribe = onValue(
      pollsRef,
      (snapshot) => {
        const data = snapshot.val();

        if (!data || typeof data !== "object") {
          setPolls([]);
          setLoading(false);
          setError("");
          return;
        }

        const transformedData: Poll[] = Object.entries(data)
          .filter(
            ([_, pollData]) =>
              pollData !== null &&
              typeof pollData === "object"
          )
          .map(([pollKey, pollData]) => {
            const poll = pollData as {
              title?: string;
              options?: Record<string, PollOption> | PollOption[] | null;
            };

            let options: PollOption[] = [];

            if (Array.isArray(poll.options)) {
              options = poll.options;
            } else if (
              poll.options &&
              typeof poll.options === "object"
            ) {
              options = Object.values(poll.options);
            }

            return {
              id: pollKey,
              title: poll.title || "Untitled Poll",
              options: options.filter(
                (option) =>
                  option &&
                  typeof option.value === "string"
              ),
            };
          });

        setPolls(transformedData);
        setLoading(false);
        setError("");

        console.log("Polls Loaded:", transformedData);
      },
      (err) => {
        console.error("Firebase Read Error:", err);
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  return (
    <div className="polls-container">
      <h2>All Polls</h2>

      {loading ? (
        <p>Loading Polls...</p>
      ) : error ? (
        <p>{error}</p>
      ) : polls.length === 0 ? (
        <p>No Polls Found</p>
      ) : (
        polls.map((poll) => (
          <div className="poll-card" key={poll.id}>
            <h3>{poll.title}</h3>

            {poll.options.length === 0 ? (
              <p>No options available</p>
            ) : (
              poll.options.map((option, index) => (
                <div
                  className="poll-option"
                  key={`${poll.id}-${index}`}
                >
                  <p>{option.value}</p>
                  <span>
                    Votes: {option.vote ?? 0}
                  </span>
                </div>
              ))
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default Polls;
