import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API = "http://localhost:3000/leaves";

export const fetchLeaves = createAsyncThunk("leave/fetchLeaves", async () => {
  const res = await fetch(API);
  return res.json();
});

export const addLeave = createAsyncThunk("leave/addLeave", async (leave) => {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...leave, status: "Pending" })
  });

  return res.json();
});

export const deleteLeave = createAsyncThunk("leave/deleteLeave", async (id) => {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  return id;
});

export const updateStatus = createAsyncThunk(
  "leave/updateStatus",
  async ({ id, status }) => {
    const res = await fetch(`${API}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status })
    });

    return res.json();
  }
);

const leaveSlice = createSlice({
  name: "leave",
  initialState: {
    leaves: [],
    search: "",
    loading: false
  },

  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    }
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchLeaves.fulfilled, (state, action) => {
        state.leaves = action.payload;
      })

      .addCase(addLeave.fulfilled, (state, action) => {
        state.leaves.push(action.payload);
      })

      .addCase(deleteLeave.fulfilled, (state, action) => {
        state.leaves = state.leaves.filter(
          (leave) => leave.id !== action.payload
        );
      })

      .addCase(updateStatus.fulfilled, (state, action) => {
        const index = state.leaves.findIndex(
          (l) => l.id === action.payload.id
        );

        if (index !== -1) {
          state.leaves[index] = action.payload;
        }
      });
  }
});

export const { setSearch } = leaveSlice.actions;

export default leaveSlice.reducer;