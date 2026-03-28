import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { end_point } from "../../api/api_url/api_url";
import AxiosInstance from "../../api/axiosInstnace/axiosinstance";
const {
  Login,
  createemp,
  adminsemployee,
  passwordchange,
  status,
  profile,
  profileupdate,
} = end_point;

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (data, { rejectWithValue }) => {
    try {
      const res = await AxiosInstance.post(Login, data);

      localStorage.setItem("token", res.data.token);

      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);
//create employe by admin
export const createEmployee = createAsyncThunk(
  "employee/createEmployee",
  async (data, { rejectWithValue }) => {
    try {
      const res = await AxiosInstance.post(createemp, data);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);
//get all employee by admin
export const getAllEmployees = createAsyncThunk(
  "employee/getAllEmployees",
  async (_, { rejectWithValue }) => {
    try {
      const res = await AxiosInstance.get(adminsemployee);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);
// employe profile status change by admin
export const toggleEmployeeStatus = createAsyncThunk(
  "employee/toggleStatus",
  async (id, { rejectWithValue }) => {
    try {
      const res = await AxiosInstance.patch(
        status(id), //  dynamic call
      );

      return { id, data: res.data };
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);
//employee profile
export const getEmployeeProfile = createAsyncThunk(
  "employee/getProfile",
  async (_, { rejectWithValue }) => {
    try {
      const res = await AxiosInstance.get(profile);
      return res.data; // full response
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);
//password change
export const changeEmployeePassword = createAsyncThunk(
  "employee/changePassword",
  async ({ oldPassword, newPassword }, { rejectWithValue }) => {
    try {
      const res = await AxiosInstance.post(passwordchange, {
        oldPassword,
        newPassword,
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);
const initialvalue = {
  user: [],
  employees: [],
  passwordStatus: null,
  isLoading: false,
  error: null,
};

const Empmanageslice = createSlice({
  name: "auth",
  initialState: initialvalue,
  reducers: {
    logout: (state) => {
      localStorage.removeItem("token");
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    //login
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
    builder
      //  CREATE EMPLOYEE
      .addCase(createEmployee.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createEmployee.fulfilled, (state, action) => {
        state.isLoading = false;

        if (action.payload?.data) {
          state.employees.unshift(action.payload.data);
        }
        //console.log("CREATE RES:", action.payload);
      })
      .addCase(createEmployee.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
    //adimn all employee (create by admin)
    builder
      //  loading
      .addCase(getAllEmployees.pending, (state) => {
        state.isLoading = true;
      })

      // success
      .addCase(getAllEmployees.fulfilled, (state, action) => {
        state.isLoading = false;
        state.employees = action.payload.data;
      })

      //  error
      .addCase(getAllEmployees.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
    //toggle status
    builder
      .addCase(toggleEmployeeStatus.pending, (state, action) => {
        const id = action.meta.arg;

        const emp = state.employees.find((e) => e._id === id);

        if (emp) {
          //  instant toggle (UI update immediately)
          emp.status = emp.status === "active" ? "inactive" : "active";
        }
      })
      .addCase(toggleEmployeeStatus.fulfilled, (state, action) => {
        const { id, data } = action.payload;

        const emp = state.employees.find((e) => e._id === id);

        if (emp && data?.status) {
          emp.status = data.status;
        }
      })
      .addCase(toggleEmployeeStatus.rejected, (state, action) => {
        const id = action.meta.arg;

        const emp = state.employees.find((e) => e._id === id);

        if (emp) {
          //  revert back if API fails
          emp.status = emp.status === "active" ? "inactive" : "active";
        }
      });

    builder
      //  PROFILE FETCH
      .addCase(getEmployeeProfile.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getEmployeeProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.data; //  main data
      })
      .addCase(getEmployeeProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
    // ============ CHANGE PASSWORD =============
    builder
      .addCase(changeEmployeePassword.pending, (state) => {
        state.isLoading = true;
        state.passwordStatus = null;
        state.error = null;
      })
      .addCase(changeEmployeePassword.fulfilled, (state, action) => {
        state.isLoading = false;
        state.passwordStatus = "Password changed successfully!";
        state.user = {
          ...state.user,
          isFirstLogin: false, // update firstLogin
        };
      })
      .addCase(changeEmployeePassword.rejected, (state, action) => {
        state.isLoading = false;
        state.passwordStatus = null;
        state.error = action.payload;
      });
  },
});

export default Empmanageslice.reducer;
