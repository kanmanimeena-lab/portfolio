import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/firebase";

import { useDispatch, useSelector } from "react-redux";

import {
  addBlog,
  displayBlog,
  updateBlog,
  deleteBlog,
  likeblog
} from "./store";

import { Heart, Pencil, Trash } from "lucide-react";

function Blog() {

  const dispatch = useDispatch();

  const [admin, setAdmin] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  const blog = useSelector(
    (state) => state.blog.bloglist
  );

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);

  // Check Firebase admin access
  useEffect(() => {

    window.scrollTo(0, 0);

const unsubscribe = onAuthStateChanged(auth, (user) => {

  if (user) {

    const isAdmin =
      user.uid === "aJ49KaZFOHaeGgUWRevfhy5WNKS2"
;

    console.log("Firebase UID:", user.uid);
    console.log("ENV UID:", process.env.REACT_APP_ADMIN_UID);

    setAdmin(isAdmin);

    console.log("Is Admin:", isAdmin);

    if (isAdmin) {
      dispatch(displayBlog());
    }

  } else {

    setAdmin(false);
    console.log("User is not logged in");

  }

  setAuthChecked(true);

});

    return () => unsubscribe();

  }, [dispatch]);

  // Title input
  const funtitle = (e) => {
    setTitle(e.target.value);
  };

  // Content input
  const funcontent = (e) => {
    setContent(e.target.value);
  };

  // Add or Update Blog
  const addhandling = async () => {

    if (!title.trim() || !content.trim()) {
      alert("Please enter both title and content");
      return;
    }

    try {

      if (editId) {

        await dispatch(updateBlog({
          _id: editId,
          title,
          content
        })).unwrap();

        alert("Blog updated successfully");

      } else {

        await dispatch(addBlog({
          title,
          content
        })).unwrap();

        alert("Blog added successfully");
      }

      setTitle("");
      setContent("");
      setEditId(null);

    } catch (error) {
      alert("Unable to save blog");
    }
  };

  // Edit Blog
  const edithandling = (item) => {
    setTitle(item.title);
    setContent(item.content);
    setEditId(item._id);
  };

  // Delete Blog
  const deletehandling = async (item) => {

    if (window.confirm("Do you want to delete this blog?")) {

      try {
        await dispatch(deleteBlog(item)).unwrap();
        alert("Blog deleted successfully");
      } catch (error) {
        alert("Unable to delete blog");
      }
    }
  };

  // Like Blog
  const counthandling = (index) => {
    dispatch(likeblog(index));
  };

  // Wait until Firebase checks the user
  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Checking access...
      </div>
    );
  }

  // Admin access denied
  if (!admin) {
    return (
      <div className="bg-[#FAF7F2] min-h-screen flex items-center justify-center">

        <div className="bg-white p-10 rounded-xl shadow-lg text-center">

          <h1 className="text-red-500 text-2xl font-bold">
            Access Denied!
          </h1>

          <p className="text-[#293044] mt-3">
            Only administrators can access this page.
          </p>

        </div>

      </div>
    );
  }

  // Admin Blog Page
  return (

    <div className="bg-[#FAF7F2] w-full min-h-screen p-5">

      <div className="lg:flex flex-row gap-8">

        {/* Create Blog Form */}

        <div className="bg-white max-w-md w-full p-10 rounded-xl shadow-xl mt-10 border border-blue-300">

          <h1 className="font-bold text-[#171C2F] text-2xl">
            {editId ? "Edit Blog" : "Create a New Blog"}
          </h1>

          <form className="mt-8">

            <label className="text-[#293044] font-medium">
              Blog Title
            </label>

            <input
              value={title}
              onChange={funtitle}
              type="text"
              placeholder="Enter blog title"
              className="border border-gray-300 rounded-lg mt-2 p-3 w-full focus:outline-none focus:border-[#F97316]"
            />

            <textarea
              value={content}
              onChange={funcontent}
              placeholder="Write your blog content..."
              rows="6"
              className="border border-gray-300 rounded-lg mt-2 p-3 w-full resize-none focus:outline-none focus:border-[#F97316]"
            />

            <button
              onClick={(e) => {
                e.preventDefault();
                addhandling();
              }}
              type="button"
              className="bg-[#F97316] text-white font-semibold rounded-lg px-8 py-3 mt-8 w-full hover:bg-[#FB923C] transition"
            >
              {editId ? "Update Blog" : "+ Add Blog"}
            </button>

            {editId && (
              <button
                type="button"
                onClick={() => {
                  setTitle("");
                  setContent("");
                  setEditId(null);
                }}
                className="text-[#171C2F] mt-3 w-full"
              >
                Cancel Edit
              </button>
            )}

          </form>
        </div>

        {/* All Blogs */}

        <div className="flex-1 mt-10 lg:mt-10">

          <h1 className="font-bold text-xl mb-5 text-[#171C2F]">
            All Blogs
          </h1>

          <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5 w-full">

            {blog.length === 0 ? (

              <p className="text-[#9296A3]">
                No blogs added yet.
              </p>

            ) : (

              blog.map((item, index) => (

                <div
                  key={item._id}
                  className="border-b border-gray-200 py-5"
                >

                  <h2 className="font-bold text-[#171C2F]">
                    {item.title}
                  </h2>

                 

                  <p className="text-[#293044] mt-3">
                    {item.content}
                  </p>

                  <div className="flex justify-between items-center mt-5">

                    <div className="flex flex-row gap-2 items-center font-semibold text-[#F97316]">

                      <Heart size={20} />

                      <button
                        onClick={() => counthandling(index)}
                        className="text-[#F97316] font-semibold cursor-pointer"
                      >
                        Like
                      </button>

                      <p>{item.like ?? 0}</p>

                    </div>

                    <div className="flex gap-4 items-center">

                      <button
                        onClick={() => edithandling(item)}
                        className="cursor-pointer"
                        title="Edit blog"
                      >
                        <Pencil size={20} color="red" />
                      </button>

                      <button
                        onClick={() => deletehandling(item)}
                        className="cursor-pointer"
                        title="Delete blog"
                      >
                        <Trash size={20} color="red" />
                      </button>

                    </div>

                  </div>

                </div>

              ))

            )}

          </div>
        </div>

      </div>
    </div>
  );
}

export default Blog;
