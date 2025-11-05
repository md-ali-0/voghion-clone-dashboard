import { tags, userTags } from "@/constants";
import { TArgsParam, TResponseRedux, User } from "@/types";
import { baseApi } from "../../api/baseApi";

const url = `/users`;

const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // check username existence
    checkUsername: builder.query({
      query: (username) => ({
        url: `/users/check-username?username=${username}`,
        method: "GET",
      }),
    }),
    getAllUsers: builder.query({
      query: (args: TArgsParam) => {
        const cleanedParams = Object.entries(args || {}).reduce(
          (acc, [key, value]) => {
            if (
              value !== null &&
              value !== undefined &&
              value !== "" &&
              value !== "all"
            ) {
              acc[key] = value;
            }
            return acc;
          },
          {} as TArgsParam,
        );

        return {
          url: `${url}/list`,
          params: cleanedParams,
        };
      },
      transformResponse: (response: TResponseRedux<User[]>) => {
        return { data: response.data, metadata: response.metadata };
      },
      providesTags: [userTags.all],
    }),
    getSingleUser: builder.query({
      query: (id) => ({
        url: `${url}/${id}`,
        method: "GET",
      }),

      transformResponse: (response: TResponseRedux<User>) => {
        return response.data;
      },
    }),
    createUser: builder.mutation({
      query: (data) => {
        return {
          url: url,
          method: "POST",
          body: data,
        };
      },
      invalidatesTags: [tags.userTag, userTags.all],
    }),
    updateProfile: builder.mutation({
      query: (data) => {
        return {
          url: `${url}/${data?.id}`,
          method: "PATCH",
          body: data?.data,
        };
      },
      invalidatesTags: [tags.userTag],
    }),
    updateUser: builder.mutation({
      query: (data) => {
        return {
          url: `${url}/${data?.id}`,
          method: "PATCH",
          body: data?.data,
        };
      },
      invalidatesTags: [userTags.all],
    }),
    deleteUser: builder.mutation({
      query: (id) => {
        return {
          url: `${url}/${id}`,
          method: "DELETE",
        };
      },
      invalidatesTags: [...Object.values(userTags)],
    }),
  }),
});

export const {
  useGetAllUsersQuery,
  useCheckUsernameQuery,
  useGetSingleUserQuery,
  useUpdateProfileMutation,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = userApi;
