import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import AdminDashboard from "../pages/admin/AdminDashboard";
import InstructorDashboard from "../pages/instructor/InstructorDashboard";
import StudentDashboard from "../pages/student/StudentDashboard";
import Students from "../pages/admin/Students";
import Instructors from "../pages/admin/Instructors";
import Courses from "../pages/admin/Courses";
import MyCourses from "../pages/instructor/MyCourses";
import CreateCourse from "../pages/instructor/CreateCourse";
import AddLesson from "../pages/instructor/Addlesson";
import CourseLessons from "../pages/instructor/CourseLessons";
import Courses2 from "../pages/student/Courses2";
import CourseDetails from "../pages/student/CourseDetails";
import MyLearning from "../pages/student/MyLearning";
import Classroom from "../pages/student/Classroom";
import ProtectedRoute from "./ProtectedRoute";

export default function AppRoutes() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/admin"
                    element={

                        <ProtectedRoute role="admin">

                            <AdminDashboard />

                        </ProtectedRoute>

                    }
                />

                <Route
                    path="/instructor"
                    element={

                        <ProtectedRoute role="instructor">

                            <InstructorDashboard />

                        </ProtectedRoute>

                    }
                />

                <Route
                    path="/student"
                    element={

                        <ProtectedRoute role="student">

                            <StudentDashboard />

                        </ProtectedRoute>

                    }
                />
                <Route
              path="/admin/students"
               element={
               <ProtectedRoute role="admin">
                <Students />
                    </ProtectedRoute>
               }
               />

                              <Route
               path="/admin/instructors"
               element={
                   <ProtectedRoute role="admin">
                        <Instructors />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                   path="/admin/courses"
              element={
                  <ProtectedRoute role="admin">
                   <Courses />
          </ProtectedRoute>
                   }
                       />



                       <Route
    path="/instructor/courses"
    element={
        <ProtectedRoute role="instructor">
            <MyCourses />
        </ProtectedRoute>
    }
/>
<Route
    path="/instructor/create-course"
    element={
        <ProtectedRoute role="instructor">
            <CreateCourse />
        </ProtectedRoute>
    }
/>
                <Route
    path="/instructor/course/:courseId/add-lesson"
    element={
        <ProtectedRoute role="instructor">
            <AddLesson />
        </ProtectedRoute>
    }
/>           <Route
    path="/instructor/course/:courseId/lessons"
    element={
        <ProtectedRoute role="instructor">
            <CourseLessons />
        </ProtectedRoute>
    }
/>
<Route
    path="/student/courses"
    element={
        <ProtectedRoute role="student">
            <Courses2 />
        </ProtectedRoute>
    }
/>
<Route
    path="/student/my-learning"
    element={
        <ProtectedRoute role="student">
            <MyLearning />
        </ProtectedRoute>
    }
/>
<Route
    path="/student/course/:id"
    element={
        <ProtectedRoute role="student">
            <CourseDetails/>
        </ProtectedRoute>
    }
/>
<Route
    path="/student/course/:courseId/classroom"
    element={
        <ProtectedRoute role="student">
            <Classroom />
        </ProtectedRoute>
    }
/>

                


            </Routes>

        </BrowserRouter>

    );

}