import React from "react";
import appwriteService from "../appwrite/config";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function PostCard({ $id, title, featuredImage }) {
  const navigate = useNavigate();
  const authStatus = useSelector((state) => state.auth.status);

  const handleCardClick = (e) => {
    if (!authStatus) {
      e.preventDefault();
      navigate("/login", {
        state: { message: "You must be logged in to read posts." },
      });
    }
  };

  return (
    <Link to={`/post/${$id}`} onClick={handleCardClick}>
      <div className="w-full bg-white rounded-xl p-4 border border-gray-200 transition-shadow duration-300 ease-in-out hover:shadow-lg">
        <div className="w-full justify-center mb-4">
          <img
            src={appwriteService.getFilePreview(featuredImage)}
            alt={title}
            className="rounded-lg w-full object-cover aspect-video"
          />
        </div>
        <h2 className="text-lg font-bold text-gray-900">{title}</h2>
      </div>
    </Link>
  );
}

export default PostCard;
