import React from "react";
import { createRoot } from "react-dom/client";
import profile1 from "./images/profile.png";
import profile2 from "./images/profile2.jpg";
import SingleComment from "./SingleComment";
import UserCard from "./UserCard";

const App = () => {
  return (
    <div className="ui comments">
      <UserCard name="Sherlock">
        <SingleComment
          name="Sherlock"
          date="Today at 9:00PM"
          text="It's Amazing!"
          picture={profile1}
        />
      </UserCard>
      <UserCard name="John">
        <SingleComment
          name="John"
          date="Today at 10:00PM"
          text="Great Job"
          picture={profile2}
        />
      </UserCard>
      <UserCard name="Moriarty">
        <SingleComment
          name="Moriarty"
          date="Today at 11:00PM"
          text="Thanks..."
          picture={profile1}
        />
      </UserCard>
    </div>
  );
};

const root = createRoot(document.querySelector("#root"));

root.render(<App />);
