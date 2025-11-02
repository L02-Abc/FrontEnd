import React, { useState } from "react";
import { AppProvider, useApp } from "./lib/context";
import { Layout } from "./components/Layout";
import { LoginScreen } from "./components/auth/LoginScreen";
import { AuthorizeScreen } from "./components/auth/AuthorizeScreen";
import { StudentDashboard } from "./components/student/StudentDashboard";
import { StudentGroups } from "./components/student/StudentGroups";
import { StudentClasses } from "./components/student/StudentClasses";
import { StudentTutors } from "./components/student/StudentTutors";
import { StudentDocuments } from "./components/student/StudentDocuments";
import { StudentFeedback } from "./components/student/StudentFeedback";
import { StudentSettings } from "./components/student/StudentSettings";
import { TutorDashboard } from "./components/tutor/TutorDashboard";
import { TutorManageClass } from "./components/tutor/TutorManageClass";
import { TutorSchedule } from "./components/tutor/TutorSchedule";
import { TutorProgress } from "./components/tutor/TutorProgress";
import { TutorDocuments } from "./components/tutor/TutorDocuments";
import { TutorFeedback } from "./components/tutor/TutorFeedback";
import { TutorSettings } from "./components/tutor/TutorSettings";
import { Toaster } from "./components/ui/sonner";
import { mockStudents, mockTutors } from "./lib/mockData";
import { UserRole } from "./types";

function AppContent() {
  const {
    isAuthenticated,
    setIsAuthenticated,
    currentUser,
    setCurrentUser,
  } = useApp();
  const [currentPage, setCurrentPage] = useState("login");
  const [loginUsername, setLoginUsername] = useState("");

  const handleLogin = (username: string) => {
    setLoginUsername(username);
    setCurrentPage("authorizing");
  };

  const handleAuthorized = (role: UserRole) => {
    // Simulate fetching user data from HCMUT_DATACORE
    const userData =
      role === "student" ? mockStudents[0] : mockTutors[0];
    setCurrentUser(userData);
    setIsAuthenticated(true);
    setCurrentPage(
      role === "student"
        ? "student-dashboard"
        : "tutor-dashboard",
    );
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  // Render authentication screens
  if (!isAuthenticated) {
    if (currentPage === "login") {
      return <LoginScreen onLogin={handleLogin} />;
    }
    if (currentPage === "authorizing") {
      return (
        <AuthorizeScreen
          username={loginUsername}
          onAuthorized={handleAuthorized}
        />
      );
    }
  }

  // Render main application
  const renderContent = () => {
    switch (currentPage) {
      // Student pages
      case "student-dashboard":
        return <StudentDashboard onNavigate={handleNavigate} />;
      case "student-groups":
        return <StudentGroups />;
      case "student-classes":
        return <StudentClasses />;
      case "student-tutors":
        return <StudentTutors />;
      case "student-documents":
        return <StudentDocuments />;
      case "student-feedback":
        return <StudentFeedback />;
      case "student-settings":
        return <StudentSettings />;

      // Tutor pages
      case "tutor-dashboard":
        return <TutorDashboard onNavigate={handleNavigate} />;
      case "tutor-manage-class":
        return <TutorManageClass />;
      case "tutor-schedule":
        return <TutorSchedule />;
      case "tutor-progress":
        return <TutorProgress />;
      case "tutor-documents":
        return <TutorDocuments />;
      case "tutor-feedback":
        return <TutorFeedback />;
      case "tutor-settings":
        return <TutorSettings />;

      // Profile & Settings (shared)
      case "profile":
        return (
          <div className="space-y-6">
            <h1 className="text-3xl">Profile</h1>
            <div className="bg-white p-6 rounded-lg border">
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-600">
                    Name
                  </label>
                  <p>{currentUser?.name}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">
                    Email
                  </label>
                  <p>{currentUser?.email}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">
                    Role
                  </label>
                  <p className="capitalize">
                    {currentUser?.role}
                  </p>
                </div>
                {currentUser?.studentId && (
                  <div>
                    <label className="text-sm text-gray-600">
                      Student ID
                    </label>
                    <p>{currentUser?.studentId}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      default:
        return currentUser?.role === "student" ? (
          <StudentDashboard onNavigate={handleNavigate} />
        ) : (
          <TutorDashboard onNavigate={handleNavigate} />
        );
    }
  };

  return (
    <Layout
      currentPage={currentPage}
      onNavigate={handleNavigate}
    >
      {renderContent()}
    </Layout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
      <Toaster />
    </AppProvider>
  );
}