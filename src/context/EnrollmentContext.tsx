import React, { useState, createContext, useContext } from 'react';
export interface EnrollmentData {
  id: string;
  childFirstName: string;
  childLastName: string;
  program: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  submittedAt: string;
  role: string; // Usually 'Student'
  formData: any; // Full form data
}
interface EnrollmentContextType {
  enrollments: EnrollmentData[];
  addEnrollment: (data: any) => void;
  updateStatus: (
  id: string,
  status: 'Pending' | 'Approved' | 'Rejected')
  => void;
  getStudentEnrollment: (studentName: string) => EnrollmentData | undefined;
}
const EnrollmentContext = createContext<EnrollmentContextType | undefined>(
  undefined
);
// Mock initial data for admin view
const MOCK_ENROLLMENTS: EnrollmentData[] = [
{
  id: '1',
  childFirstName: 'Maria',
  childLastName: 'Santos',
  program: 'Pre-Kindergarten 1',
  status: 'Approved',
  submittedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  role: 'Student',
  formData: {}
},
{
  id: '2',
  childFirstName: 'Juan',
  childLastName: 'Dela Cruz',
  program: 'Pre-Kindergarten 1',
  status: 'Pending',
  submittedAt: new Date(Date.now() - 86400000).toISOString(),
  role: 'Student',
  formData: {}
},
{
  id: '3',
  childFirstName: 'Sofia',
  childLastName: 'Reyes',
  program: 'Pre-Kindergarten 1',
  status: 'Pending',
  submittedAt: new Date().toISOString(),
  role: 'Student',
  formData: {}
}];

export function EnrollmentProvider({ children }: {children: ReactNode;}) {
  const [enrollments, setEnrollments] =
  useState<EnrollmentData[]>(MOCK_ENROLLMENTS);
  const addEnrollment = (formData: any) => {
    const newEnrollment: EnrollmentData = {
      id: Math.random().toString(36).substr(2, 9),
      childFirstName: formData.childFirstName,
      childLastName: formData.childLastName,
      program: 'Pre-Kindergarten 1',
      status: 'Pending',
      submittedAt: new Date().toISOString(),
      role: 'Student',
      formData: formData
    };
    setEnrollments((prev) => [newEnrollment, ...prev]);
  };
  const updateStatus = (
  id: string,
  status: 'Pending' | 'Approved' | 'Rejected') =>
  {
    setEnrollments((prev) =>
    prev.map((enrollment) =>
    enrollment.id === id ?
    {
      ...enrollment,
      status
    } :
    enrollment
    )
    );
  };
  const getStudentEnrollment = (studentName: string) => {
    // In a real app, we'd query by user ID. Here we'll just find the most recent one
    // that matches the current session or just return the latest added one for demo purposes
    // if we had user ID linkage.
    // For this demo, we'll return the most recently added enrollment to simulate "my enrollment"
    return enrollments[0];
  };
  return (
    <EnrollmentContext.Provider
      value={{
        enrollments,
        addEnrollment,
        updateStatus,
        getStudentEnrollment
      }}>

      {children}
    </EnrollmentContext.Provider>);

}
export function useEnrollment() {
  const context = useContext(EnrollmentContext);
  if (context === undefined) {
    throw new Error('useEnrollment must be used within an EnrollmentProvider');
  }
  return context;
}