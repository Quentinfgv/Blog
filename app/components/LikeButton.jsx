'use client';

import { useState } from "react";

export default function LikeButton({ initialCount = 0 }) {
  const [likes, setLikes] = useState(initialCount);
  const [liked, setLiked] = useState(false);

  const handleClick = () => {
    setLiked((prev) => !prev);
    setLikes((prev) => (liked ? prev - 1 : prev + 1));
  };

  return (
    <button
      type="button"
      className={`btn ${liked ? "btn-success" : "btn-outline-success"} mt-3`}
      onClick={handleClick}
    >
      {liked ? "Je n'aime plus" : "J'aime"} ({likes})
    </button>
  );
}

