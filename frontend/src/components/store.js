
import {
  createSlice,
  configureStore,
  createAsyncThunk
} from "@reduxjs/toolkit";

import axios from "axios";

// POST - Add Blog
export const addBlog = createAsyncThunk(
  "blog/addBlog",
  async (blogData) => {
    const response = await axios.post(
      "http://localhost:5000/add",
      blogData
    );

    return response.data;
  }
);

// GET - Display Blogs
export const displayBlog = createAsyncThunk(
  "blog/displayBlog",
  async () => {
    const response = await axios.get(
      "http://localhost:5000/display"
    );

    return response.data;
  }
);

// PUT - Update Blog
export const updateBlog = createAsyncThunk(
  "blog/updateBlog",
  async (blogData) => {
    const response = await axios.put(
      `http://localhost:5000/update/${blogData._id}`,
      blogData
    );

    return response.data;
  }
);

// DELETE - Delete Blog
export const deleteBlog = createAsyncThunk(
  "blog/deleteBlog",
  async (blogData) => {
    const response = await axios.delete(
      `http://localhost:5000/delete/${blogData._id}`
    );

    return response.data;
  }
);

// Initial State
const initialState = {
  bloglist: []
};

// Create Slice
const blogSlice = createSlice({
  name: "blog",
  initialState,

  reducers: {
    likeblog: (state, action) => {
      state.bloglist[action.payload].like += 1;
    }
  },

  extraReducers: (builder) => {
    builder

      // POST
      .addCase(addBlog.fulfilled, (state, action) => {
        state.bloglist.push(action.payload);
      })

      // GET
      .addCase(displayBlog.fulfilled, (state, action) => {
        state.bloglist = action.payload;
      })

      // PUT
      .addCase(updateBlog.fulfilled, (state, action) => {
        const index = state.bloglist.findIndex(
          (item) => item._id === action.payload._id
        );

        if (index !== -1) {
          state.bloglist[index] = action.payload;
        }
      })

      // DELETE
      .addCase(deleteBlog.fulfilled, (state, action) => {
        state.bloglist = state.bloglist.filter(
          (item) => item._id !== action.payload._id
        );
      });
  }
});

// Export Actions
export const { likeblog } = blogSlice.actions;

// Configure Store
export const store = configureStore({
  reducer: {
    blog: blogSlice.reducer
  }
});
