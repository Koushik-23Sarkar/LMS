import axiosClient from "./axiosClient";

export const Course = {
  getACourse: async (courseId: string) => {
    try {
      const responce = await axiosClient.get(`/api/course/${courseId}`);
      console.log(responce);
    } catch (error) {

        console.error('[GET: /api/courses/[courseId]] '+error)
    }
  },
};
